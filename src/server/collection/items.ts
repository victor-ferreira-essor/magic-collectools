import "server-only";

import { randomUUID } from "node:crypto";

import { z } from "zod";

import { Prisma, type Card } from "@/generated/prisma/client";
import { pickImages } from "@/lib/card-image";
import { CONDITIONS, FINISHES, LANGUAGES } from "@/lib/cards";
import type { OfflineCard } from "@/lib/offline/snapshot";

import { findPrinting } from "../cards/search";
import { getDb } from "../db";
import { CollectionError } from "./errors";
import { mergeItems, writeCollection, type Transaction } from "./write";

export const itemInput = z.object({
  /** Qualquer idioma da impressão serve; o item guarda sempre a de base. */
  cardId: z.guid(),
  quantity: z.int().min(1).max(9999),
  finish: z.enum(FINISHES),
  /** Near Mint, se não for informada. */
  condition: z.enum(CONDITIONS).optional(),
  language: z.string().min(1),
  /** `null` é sem local. */
  locationId: z.guid().nullable().optional(),
});
export type ItemInput = z.infer<typeof itemInput>;

/** Todos os itens da conta, na ordem em que entraram, com os dados no idioma de cada cópia. */
export async function listItems(userId: string): Promise<OfflineCard[]> {
  const items = await getDb().collectionItem.findMany({
    where: { userId },
    include: {
      card: true,
      location: { select: { id: true, name: true } },
      allocations: {
        select: { quantity: true, deck: { select: { name: true } } },
        orderBy: { deck: { name: "asc" } },
      },
    },
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
  });

  type Localized = Pick<Card, "id" | "printedName" | "imageUrl" | "imageBackUrl">;
  const rows = await getDb().$queryRaw<(Localized & { itemId: string })[]>`
    SELECT
      "item"."id" AS "itemId", "own"."id", "own"."printedName", "own"."imageUrl",
      "own"."imageBackUrl"
    FROM "collection_item" AS "item"
    JOIN "card" AS "base" ON "base"."id" = "item"."cardId"
    JOIN "card" AS "own"
      ON "own"."setCode" = "base"."setCode"
      AND "own"."collectorNumber" = "base"."collectorNumber"
      AND "own"."lang" = "item"."language"
      AND NOT "own"."replaced"
    WHERE "item"."userId" = ${userId}`;
  const localized = new Map(rows.map((row) => [row.itemId, row]));

  return items.map(({ card, ...item }) => {
    const own = localized.get(item.id);
    return {
      id: item.id,
      scryfallId: (own ?? card).id,
      name: card.name,
      printedName: (own ?? card).printedName,
      setCode: card.setCode,
      setName: card.setName,
      collectorNumber: card.collectorNumber,
      quantity: item.quantity,
      finish: item.finish,
      condition: item.condition,
      language: item.language,
      location: item.location,
      decks: item.allocations.map(({ deck, quantity }) => ({ name: deck.name, quantity })),
      ...pickImages(own, card),
      addedAt: item.createdAt.toISOString(),
    };
  });
}

/** Cria o item ou soma ao idêntico. */
export async function addItem(userId: string, input: ItemInput) {
  const { quantity, finish, language, condition = "NM", locationId = null } = input;

  return writeCollection(userId, async (db) => {
    const cardId = await checkPrinting(db, input);
    await checkLocation(db, userId, locationId);
    const [item] = await db.$queryRaw<{ id: string; quantity: number }[]>`
      INSERT INTO "collection_item" (
        "id", "userId", "cardId", "quantity", "finish", "condition", "language", "locationId",
        "updatedAt"
      )
      VALUES (
        ${randomUUID()}::uuid, ${userId}, ${cardId}::uuid, ${quantity}, ${finish}, ${condition},
        ${language}, ${locationId}::uuid, now()
      )
      ON CONFLICT ("userId", "cardId", "finish", "condition", "language", "locationId")
      DO UPDATE SET
        "quantity" = "collection_item"."quantity" + excluded."quantity",
        "updatedAt" = excluded."updatedAt"
      RETURNING "id", "quantity"`;
    return item!;
  });
}

/**
 * Altera os atributos enviados. Se o item ficar idêntico a outro, os dois viram um só, e o `id`
 * devolvido é o do que ficou. `overAllocated` traz os decks quando há mais cópias alocadas do que
 * possuídas: é um aviso, a alteração já foi salva.
 */
export async function updateItem(userId: string, id: string, changes: Partial<ItemInput>) {
  return writeCollection(userId, async (db) => {
    const current = await findItem(db, userId, id);
    const next = {
      cardId: changes.cardId ?? current.cardId,
      quantity: changes.quantity ?? current.quantity,
      finish: changes.finish ?? current.finish,
      condition: changes.condition ?? current.condition,
      language: changes.language ?? current.language,
      locationId: changes.locationId === undefined ? current.locationId : changes.locationId,
    };
    // Só confere o que mudou: o Scryfall pode ter corrigido a impressão depois do cadastro.
    if (
      next.cardId !== current.cardId ||
      next.finish !== current.finish ||
      next.language !== current.language
    ) {
      next.cardId = await checkPrinting(db, next);
    }
    if (next.locationId !== current.locationId) await checkLocation(db, userId, next.locationId);

    const { quantity, ...identity } = next;
    const twin = await db.collectionItem.findFirst({
      where: { userId, ...identity, id: { not: id } },
      select: { id: true },
    });
    if (twin) {
      await db.collectionItem.update({ where: { id }, data: { quantity } });
      await mergeItems(db, Prisma.sql`SELECT ${id}::uuid AS "from", ${twin.id}::uuid AS "to"`);
    } else {
      await db.collectionItem.update({ where: { id }, data: next });
    }

    const keptId = twin?.id ?? id;
    return {
      id: keptId,
      merged: Boolean(twin),
      overAllocated: await findOverAllocated(db, keptId),
    };
  });
}

/** Com cópias em decks, só remove se `confirmed`; antes disso, devolve os decks afetados. */
export async function removeItem(
  userId: string,
  id: string,
  { confirmed }: { confirmed: boolean },
): Promise<{ removed: true } | { removed: false; decks: string[] }> {
  return writeCollection(userId, async (db) => {
    await findItem(db, userId, id);
    const allocations = await findAllocations(db, id);
    if (allocations.length > 0 && !confirmed) {
      return { removed: false, decks: allocations.map(({ deck }) => deck.name) };
    }
    await db.collectionItem.delete({ where: { id } });
    return { removed: true };
  });
}

async function findItem(db: Transaction, userId: string, id: string) {
  const item = await db.collectionItem.findFirst({ where: { id, userId } });
  if (!item) throw new CollectionError("ITEM_NOT_FOUND");
  return item;
}

const findAllocations = (db: Transaction, itemId: string) =>
  db.allocation.findMany({
    where: { itemId },
    select: { quantity: true, deck: { select: { name: true } } },
    orderBy: { deck: { name: "asc" } },
  });

async function findOverAllocated(db: Transaction, itemId: string) {
  const { quantity } = await db.collectionItem.findUniqueOrThrow({ where: { id: itemId } });
  const allocations = await findAllocations(db, itemId);
  const allocated = allocations.reduce((sum, allocation) => sum + allocation.quantity, 0);
  if (allocated <= quantity) return [];
  return allocations.map((allocation) => ({
    deck: allocation.deck.name,
    quantity: allocation.quantity,
  }));
}

/** Confere acabamento e idioma e devolve o id da impressão de base. */
async function checkPrinting(
  db: Transaction,
  item: { cardId: string; finish: string; language: string },
) {
  const printing = await findPrinting(item.cardId, db);
  if (!printing) throw new CollectionError("CARD_NOT_FOUND");
  if (!printing.finishes.includes(item.finish)) throw new CollectionError("FINISH_UNAVAILABLE");
  // Os idiomas da lista valem mesmo sem a carta no Scryfall, que demora a receber as traduzidas.
  const known: readonly string[] = LANGUAGES;
  if (!known.includes(item.language) && !printing.languages.includes(item.language)) {
    throw new CollectionError("LANGUAGE_UNAVAILABLE");
  }
  return printing.cardId;
}

async function checkLocation(db: Transaction, userId: string, locationId: string | null) {
  if (locationId === null) return;
  const count = await db.location.count({ where: { id: locationId, userId } });
  if (count === 0) throw new CollectionError("LOCATION_NOT_FOUND");
}
