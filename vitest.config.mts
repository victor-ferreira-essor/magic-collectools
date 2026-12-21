import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

const path = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": path("./src"),
      // O pacote real lança erro fora do servidor do Next.
      "server-only": path("./node_modules/server-only/empty.js"),
    },
  },
  test: {
    environment: "node",
    projects: [
      { extends: true, test: { name: "unidade", include: ["src/**/*.test.ts"] } },
      {
        extends: true,
        test: {
          name: "integracao",
          include: ["tests/integration/**/*.test.ts"],
          globalSetup: "./tests/integration/setup.ts",
          fileParallelism: false,
          // O hash de senha é lento de propósito; em máquina ocupada, 5 s não bastam.
          testTimeout: 30_000,
        },
      },
    ],
  },
});
