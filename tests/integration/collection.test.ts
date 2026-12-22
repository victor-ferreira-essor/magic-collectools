import { afterAll, beforeEach, describe, expect, it } from "vitest";

import { getDb } from "@/server/db";

import { clearCards, newCard, newDeck, newUser } from "../support/collection";

let userId: string;

beforeEach(async () => {
  await clearCards();
  userId = await newUser();
});
afterAll(clearCards);

describe("tabelas da coleção", () => {
  const attributes = { finish: "nonfoil", condition: "NM", language: "pt", quantity: 1 };

  it("recusam dois itens iguais, mesmo sem local de guarda", async () => {
    const { id: cardId } = await newCard();
    const item = { ...attributes, userId, cardId };
    await getDb().collectionItem.create({ data: item });

    await expect(getDb().collectionItem.create({ data: item })).rejects.toThrow(/Unique/);
    await getDb().collectionItem.create({ data: { ...item, condition: "SP" } });
  });

  it("recusam quantidade zero ou negativa, no item e na alocação", async () => {
    const { id: cardId } = await newCard();
    const item = { ...attributes, userId, cardId };

    for (const quantity of [0, -1]) {
      await expect(getDb().collectionItem.create({ data: { ...item, quantity } })).rejects.toThrow(
        /quantity/,
      );
    }
    const { id } = await getDb().collectionItem.create({ data: item });
    await expect(newDeck(userId, "Deck", { [id]: 0 })).rejects.toThrow(/quantity/);
  });

  it("apagam a alocação junto com o item ou o deck, e tudo junto com a conta", async () => {
    const { id: cardId } = await newCard();
    const location = await getDb().location.create({
      data: { userId, name: "Pasta", nameKey: "pasta" },
    });
    const create = (condition: string) =>
      getDb().collectionItem.create({
        data: { ...attributes, condition, userId, cardId, locationId: location.id },
      });
    const [first, second] = [await create("NM"), await create("SP")];
    const deck = await newDeck(userId, "Deck", { [first.id]: 1, [second.id]: 1 });

    await getDb().collectionItem.delete({ where: { id: first.id } });
    expect(await getDb().allocation.count({ where: { deckId: deck.id } })).toBe(1);
    await getDb().deck.delete({ where: { id: deck.id } });
    expect(await getDb().allocation.count({ where: { itemId: second.id } })).toBe(0);
    expect(await getDb().collectionItem.count({ where: { userId } })).toBe(1);

    await getDb().user.delete({ where: { id: userId } });
    expect(await getDb().collectionItem.count({ where: { userId } })).toBe(0);
    expect(await getDb().location.count({ where: { userId } })).toBe(0);
  });

  it("não têm nenhuma coluna de preço (CA-COL-03)", async () => {
    const columns = await getDb().$queryRaw<{ column_name: string }[]>`
      SELECT column_name FROM information_schema.columns
      WHERE table_name IN ('collection_item', 'allocation', 'deck', 'location')`;

    expect(columns.length).toBeGreaterThan(10);
    for (const { column_name } of columns) {
      expect(column_name).not.toMatch(/price|cost|paid|value|preco|valor/i);
    }
  });
});
