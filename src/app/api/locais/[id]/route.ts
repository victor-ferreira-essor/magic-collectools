import { locationInput, removeLocation, renameLocation } from "@/server/collection/locations";
import { collectionRoute, readBody, readId, type IdContext } from "@/server/collection/route";

export const PATCH = collectionRoute(async (request, user, context: IdContext) => {
  const id = await readId(context, "LOCATION_NOT_FOUND");
  const { name } = await readBody(request, locationInput);
  return Response.json(await renameLocation(user.id, id, name));
});

export const DELETE = collectionRoute(async (_request, user, context: IdContext) => {
  await removeLocation(user.id, await readId(context, "LOCATION_NOT_FOUND"));
  return Response.json({ removed: true });
});
