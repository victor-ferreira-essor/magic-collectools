import { addItem, itemInput } from "@/server/collection/items";
import { collectionRoute, readBody } from "@/server/collection/route";

export const POST = collectionRoute(async (request, user) =>
  Response.json(await addItem(user.id, await readBody(request, itemInput)), { status: 201 }),
);
