// Contrato entre a API e a cópia da coleção guardada no aparelho.

/** Aumente ao mudar o formato: cópias de outra versão são ignoradas até sincronizar de novo. */
export const SNAPSHOT_VERSION = 1;

export const IMAGE_CACHE = "imagens-das-cartas";

export type OfflineCard = {
  id: string;
  name: string;
  setName: string;
  quantity: number;
  imageUrl: string | null;
};

export type Snapshot = {
  version: number;
  userId: string;
  /** Data e hora da cópia, em ISO 8601. */
  syncedAt: string;
  cards: OfflineCard[];
};
