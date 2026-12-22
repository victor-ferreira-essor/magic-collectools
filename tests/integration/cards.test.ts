import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { syncCards } from "@/server/cards/sync";
import { getDb } from "@/server/db";

import { serveScryfall } from "../support/scryfall";
import scryfallCards from "../support/scryfall-cards.json";

const card = (id: string, changes: object = {}) => ({
  id: `00000000-0000-4000-8000-${id.padStart(12, "0")}`,
  oracleId: "00000000-0000-4000-9000-000000000001",
  lang: "pt",
  name: "Lightning Bolt",
  printedName: "Raio",
  setCode: "2x2",
  setName: "Double Masters 2022",
  collectorNumber: "117",
  releasedAt: new Date("2022-07-08"),
  rarity: "uncommon",
  finishes: ["nonfoil", "foil"],
  imageStatus: "highres_scan",
  search: "lightning bolt\nraio",
  ...changes,
});

beforeEach(async () => {
  await getDb().card.deleteMany();
  await getDb().cardSync.deleteMany();
});

describe("tabela de cartas", () => {
  it("recusa duas cartas de mesma edição, número e idioma", async () => {
    await getDb().card.create({ data: card("1") });

    await expect(getDb().card.create({ data: card("2") })).rejects.toThrow(/Unique constraint/);
    await getDb().card.create({ data: card("3", { lang: "en" }) });
    expect(await getDb().card.count()).toBe(2);
  });

  it("deixa uma carta nova ocupar o lugar de uma que o Scryfall substituiu", async () => {
    await getDb().card.create({ data: card("1", { replaced: true }) });
    await getDb().card.create({ data: card("2") });

    expect(await getDb().card.count()).toBe(2);
  });
});

describe("sincronização da base de cartas", () => {
  const { comum, duasFaces, japones, digital } = scryfallCards;
  const monday = new Date("2026-12-21T12:00:00Z");
  const after = (days: number) => new Date(monday.getTime() + days * 24 * 60 * 60 * 1000);

  let scryfall: Awaited<ReturnType<typeof serveScryfall>>;
  const sync = (now = monday) => syncCards({ apiUrl: scryfall.url, now });
  const status = () => getDb().cardSync.findUniqueOrThrow({ where: { id: 1 } });

  beforeAll(async () => {
    scryfall = await serveScryfall();
  });
  afterAll(() => scryfall.close());
  beforeEach(() => {
    scryfall.state.downloads = 0;
    scryfall.state.cut = false;
    scryfall.publish([comum, duasFaces, japones, digital], "2026-12-21T10:00:00.000Z");
  });

  it("na primeira vez, grava as cartas de papel e registra a data do arquivo", async () => {
    expect(await sync()).toBe("loaded");

    expect(await getDb().card.count()).toBe(3);
    expect(await getDb().card.findUnique({ where: { id: comum.id } })).toMatchObject({
      printedName: "Aarakocra Furtivo",
      finishes: ["nonfoil", "foil"],
      releasedAt: new Date("2022-06-10"),
      faces: [expect.objectContaining({ text: comum.printed_text })],
      replaced: false,
    });
    expect(await getDb().card.findUnique({ where: { id: japones.id } })).toMatchObject({
      faces: null,
    });
    expect(await status()).toMatchObject({
      fileUpdatedAt: new Date("2026-12-21T10:00:00.000Z"),
      loadedAt: monday,
      lockedBy: null,
    });
  });

  it("não baixa de novo antes de 7 dias nem quando o arquivo é o mesmo", async () => {
    await sync();
    scryfall.publish([comum], "2026-12-22T10:00:00.000Z");
    expect(await sync(after(6))).toBe("current");

    scryfall.publish([comum], "2026-12-21T10:00:00.000Z");
    expect(await sync(after(8))).toBe("current");
    expect(scryfall.state.downloads).toBe(1);
  });

  it("depois de 7 dias, atualiza o que mudou e mantém a carta que saiu do arquivo", async () => {
    await sync();
    const changed = { ...comum, printed_text: "Texto corrigido." };
    scryfall.publish([changed, japones], "2026-12-28T10:00:00.000Z");

    expect(await sync(after(7))).toBe("loaded");

    expect(await getDb().card.count()).toBe(3);
    expect(await getDb().card.findUnique({ where: { id: comum.id } })).toMatchObject({
      faces: [expect.objectContaining({ text: "Texto corrigido." })],
    });
  });

  it("carrega de novo quando os campos guardados mudam", async () => {
    await sync();
    await getDb().cardSync.update({ where: { id: 1 }, data: { fieldsVersion: 0 } });

    expect(await sync(after(1))).toBe("loaded");
    expect(scryfall.state.downloads).toBe(2);
  });

  it("com o download cortado, não registra a carga, e a tentativa seguinte completa", async () => {
    scryfall.state.cut = true;
    await expect(sync()).rejects.toThrow();
    expect(await status()).toMatchObject({ loadedAt: null, lockedBy: null });

    scryfall.state.cut = false;
    expect(await sync()).toBe("loaded");
    expect(await getDb().card.count()).toBe(3);
  });

  it("recusa um arquivo sem cartas", async () => {
    scryfall.publish([], "2026-12-21T10:00:00.000Z");

    await expect(sync()).rejects.toThrow(/sem cartas/);
    expect((await status()).loadedAt).toBeNull();
  });

  it("faz uma só carga quando duas começam juntas", async () => {
    const results = await Promise.all([sync(), sync()]);

    expect(results).toContain("loaded");
    expect(scryfall.state.downloads).toBe(1);
  });

  it("respeita a trava de outra carga e assume a que venceu", async () => {
    const lock = (seconds: number) => {
      const data = { lockedBy: "outra", lockedUntil: new Date(Date.now() + seconds * 1000) };
      return getDb().cardSync.upsert({ where: { id: 1 }, create: data, update: data });
    };
    await lock(60);
    expect(await sync()).toBe("busy");
    expect(await status()).toMatchObject({ lockedBy: "outra" });

    await lock(-1);
    expect(await sync()).toBe("loaded");
  });

  it("troca o registro de uma impressão sem parar a carga nem apagar o antigo", async () => {
    await sync();
    const id = "11111111-1111-4111-8111-111111111111";
    scryfall.publish([{ ...comum, id }, duasFaces], "2026-12-28T10:00:00.000Z");

    expect(await sync(after(7))).toBe("loaded");

    const found = await getDb().card.findMany({ where: { setCode: "clb", lang: "pt" } });
    expect(found.map((card) => [card.id, card.replaced]).sort()).toEqual([
      [id, false],
      [comum.id, true],
    ]);
  });

  it("aceita duas cartas que trocaram de número entre si", async () => {
    const other = { ...comum, id: japones.id, name: "Outra", collector_number: "55" };
    scryfall.publish([comum, other], "2026-12-21T10:00:00.000Z");
    await sync();
    scryfall.publish(
      [
        { ...comum, collector_number: "55" },
        { ...other, collector_number: "54" },
      ],
      "2026-12-28T10:00:00.000Z",
    );

    expect(await sync(after(7))).toBe("loaded");

    const found = await getDb().card.findMany({ orderBy: { collectorNumber: "asc" } });
    expect(found.map(({ name, replaced }) => [name, replaced])).toEqual([
      ["Outra", false],
      ["Aarakocra Sneak", false],
    ]);
  });
});
