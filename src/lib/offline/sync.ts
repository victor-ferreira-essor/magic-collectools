import { syncImages, type ImageProgress } from "./images";
import type { Snapshot } from "./snapshot";
import { claimDevice, isOwner, saveSnapshot } from "./store";

/** Atualiza a cópia da coleção neste aparelho. Lança erro se não conseguir. */
export async function syncCollection(
  userId: string,
  onUpdate: (update: { syncedAt: string; images: ImageProgress }) => void,
) {
  await claimDevice(userId);

  const response = await fetch("/api/colecao");
  if (!response.ok) throw new Error(`A coleção respondeu ${response.status}`);
  const snapshot = (await response.json()) as Snapshot;
  if (snapshot.userId !== userId || !(await saveSnapshot(snapshot))) {
    throw new Error("A cópia recebida não é desta conta ou desta versão");
  }

  const urls = snapshot.cards.flatMap(({ imageUrl }) => (imageUrl ? [imageUrl] : []));
  // Pede ao navegador que não apague a cópia quando faltar espaço; ele pode recusar.
  if (urls.length > 0) await navigator.storage?.persist?.().catch(() => false);

  await syncImages(urls, {
    canStore: () => isOwner(userId),
    onProgress: (images) => onUpdate({ syncedAt: snapshot.syncedAt, images }),
  });
}
