/// <reference lib="webworker" />
import { Serwist, type PrecacheEntry } from "serwist";

import { IMAGE_CACHE } from "@/lib/offline/snapshot";

declare const self: ServiceWorkerGlobalScope & { __SW_MANIFEST?: (PrecacheEntry | string)[] };

const NETWORK_TIMEOUT_MS = 10_000;

// Só guarda arquivos do build e a página /offline, que não tem dados de ninguém. Páginas com
// sessão e respostas de /api nunca entram em cache: poderiam mostrar uma conta a outra pessoa.
const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  precacheOptions: { cleanupOutdatedCaches: true },
  clientsClaim: true,
  // A versão nova espera o usuário aceitar o aviso (ver components/offline/service-worker.tsx).
  skipWaiting: false,
});

serwist.registerCapture(
  ({ request, url }) => request.mode === "navigate" && !url.pathname.startsWith("/api/"),
  async ({ request }) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<never>((_resolve, reject) => {
      timer = setTimeout(() => reject(new Error("timeout")), NETWORK_TIMEOUT_MS);
    });
    try {
      return await Promise.race([fetch(request), timeout]);
    } catch {
      return Response.redirect("/offline", 302);
    } finally {
      clearTimeout(timer);
    }
  },
);

// As imagens são guardadas pela sincronização; aqui só são lidas.
serwist.registerCapture(
  ({ request, url }) => request.destination === "image" && url.origin !== self.location.origin,
  async ({ request }) =>
    (await caches.match(request.url, { cacheName: IMAGE_CACHE })) ?? fetch(request),
);

serwist.addEventListeners();
