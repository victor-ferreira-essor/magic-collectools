import { execFileSync } from "node:child_process";

import { loadEnvConfig } from "@next/env";

/** Usa um banco à parte (sufixo `_test`), para nunca mexer nos dados de desenvolvimento. */
export default function setup() {
  loadEnvConfig(process.cwd());
  if (!process.env.DATABASE_URL) throw new Error("Defina DATABASE_URL. Veja o .env.example.");

  const url = new URL(process.env.DATABASE_URL);
  if (!url.pathname.endsWith("_test")) url.pathname += "_test";
  process.env.DATABASE_URL = url.href;

  // Cria o banco se ele não existir e aplica as migrations.
  execFileSync("npx", ["prisma", "migrate", "deploy"], { stdio: "inherit" });
}
