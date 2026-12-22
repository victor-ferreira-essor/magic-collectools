import { SNAPSHOT_VERSION, type Snapshot } from "@/lib/offline/snapshot";
import { listItems } from "@/server/collection/items";
import { withUser } from "@/server/session";

/** Coleção inteira; é também a cópia para uso offline. */
export const GET = withUser(async (_request, user) => {
  const snapshot: Snapshot = {
    version: SNAPSHOT_VERSION,
    userId: user.id,
    syncedAt: new Date().toISOString(),
    cards: await listItems(user.id),
  };
  return Response.json(snapshot, { headers: { "Cache-Control": "no-store" } });
});
