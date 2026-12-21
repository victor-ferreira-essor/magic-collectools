import { SNAPSHOT_VERSION, type Snapshot } from "@/lib/offline/snapshot";
import { withUser } from "@/server/session";

/** Coleção inteira, para a cópia offline. As cartas chegam na change collection-core. */
export const GET = withUser(async (_request, user) => {
  const snapshot: Snapshot = {
    version: SNAPSHOT_VERSION,
    userId: user.id,
    syncedAt: new Date().toISOString(),
    cards: [],
  };
  return Response.json(snapshot, { headers: { "Cache-Control": "no-store" } });
});
