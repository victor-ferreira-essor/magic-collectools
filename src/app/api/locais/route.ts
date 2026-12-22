import { createLocation, listLocations, locationInput } from "@/server/collection/locations";
import { collectionRoute, readBody } from "@/server/collection/route";

export const GET = collectionRoute(async (_request, user) =>
  Response.json(await listLocations(user.id)),
);

export const POST = collectionRoute(async (request, user) => {
  const { name } = await readBody(request, locationInput);
  return Response.json(await createLocation(user.id, name), { status: 201 });
});
