import "server-only";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "@/generated/prisma/client";

import { parseEnv } from "./env";

// Guardado em globalThis para a recarga do `next dev` não abrir conexões sem fim.
const globalForDb = globalThis as typeof globalThis & { db?: PrismaClient };

/** Criado no primeiro uso, porque o build do Next importa as rotas sem ter banco. */
export function getDb(): PrismaClient {
  globalForDb.db ??= new PrismaClient({
    adapter: new PrismaPg({
      connectionString: parseEnv(process.env).DATABASE_URL,
      connectionTimeoutMillis: 5_000,
    }),
  });
  return globalForDb.db;
}
