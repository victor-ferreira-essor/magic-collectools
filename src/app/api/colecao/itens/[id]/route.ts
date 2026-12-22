import { itemInput, removeItem, updateItem } from "@/server/collection/items";
import { collectionRoute, readBody, readId, type IdContext } from "@/server/collection/route";

export const PATCH = collectionRoute(async (request, user, context: IdContext) => {
  const id = await readId(context, "ITEM_NOT_FOUND");
  const changes = await readBody(request, itemInput.partial());
  return Response.json(await updateItem(user.id, id, changes));
});

/** Com cópias em decks, exige `?confirmado=1`; sem isso, responde 409 com os nomes deles. */
export const DELETE = collectionRoute(async (request, user, context: IdContext) => {
  const id = await readId(context, "ITEM_NOT_FOUND");
  const confirmed = new URL(request.url).searchParams.get("confirmado") === "1";
  const result = await removeItem(user.id, id, { confirmed });
  if (result.removed) return Response.json(result);
  return Response.json({ code: "HAS_ALLOCATIONS", decks: result.decks }, { status: 409 });
});
