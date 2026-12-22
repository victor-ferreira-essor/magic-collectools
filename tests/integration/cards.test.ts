import { beforeEach, describe, expect, it } from "vitest";

import { getDb } from "@/server/db";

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
