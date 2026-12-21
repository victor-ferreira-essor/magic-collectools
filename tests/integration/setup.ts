import { execFileSync } from "node:child_process";

import { testEnv } from "../support/env";

export default function setup() {
  Object.assign(process.env, testEnv("_test"));

  // Cria o banco se ele não existir e aplica as migrations.
  execFileSync("npx", ["prisma", "migrate", "deploy"], { stdio: "inherit" });
}
