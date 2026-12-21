import { loadEnvConfig } from "@next/env";
import { defineConfig } from "prisma/config";

// O Prisma 7 não lê o .env sozinho; assim ele segue as mesmas regras do Next.
loadEnvConfig(process.cwd());

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // `prisma generate` roda sem banco, por isso a URL pode faltar aqui.
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
