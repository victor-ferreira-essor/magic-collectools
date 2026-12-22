import { randomUUID } from "node:crypto";

import { createSerwistRoute } from "@serwist/turbopack";

// Gera /serwist/sw.js durante o build, com a lista de arquivos a guardar.
export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } = createSerwistRoute(
  {
    swSrc: "src/sw.ts",
    useNativeEsbuild: true,
    // Script clássico: nem todo navegador aceita service worker em módulo.
    esbuildOptions: { format: "iife" },
    // A página cita arquivos com hash, então muda a cada build.
    additionalPrecacheEntries: [{ url: "/offline", revision: randomUUID() }],
  },
);
