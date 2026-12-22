import { createServer } from "node:http";
import type { AddressInfo } from "node:net";

import messages from "../../src/messages/pt-BR.json" with { type: "json" };

import { expect, test } from "./fixtures";

const { Offline } = messages;

test("avisa quando há versão nova e só a carrega quando a pessoa aceita", async ({
  page,
  baseURL,
}) => {
  // Fica na frente do app e, a partir de `published`, responde como se houvesse outro build:
  // muda a página /offline e a revisão dela na lista do service worker.
  let published = false;
  const proxy = createServer(async (request, response) => {
    const upstream = await fetch(new URL(request.url!, baseURL), { redirect: "manual" });
    let body = Buffer.from(await upstream.arrayBuffer());
    if (published && request.url === "/serwist/sw.js") {
      const updated = body.toString().replace(/(revision:")([^"]+",url:"\/offline")/, "$1nova-$2");
      expect(updated).not.toBe(body.toString());
      body = Buffer.from(updated);
    }
    if (published && request.url === "/offline") {
      body = Buffer.from(
        body.toString().replace("</head>", '<meta name="versao" content="2"/></head>'),
      );
    }
    response.writeHead(upstream.status, {
      "Content-Type": upstream.headers.get("content-type") ?? "text/plain",
      "Service-Worker-Allowed": "/",
    });
    response.end(body);
  });
  await new Promise<void>((resolve) => proxy.listen(0, "127.0.0.1", resolve));
  const origin = `http://localhost:${(proxy.address() as AddressInfo).port}`;

  try {
    await page.goto(`${origin}/offline`);
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    await expect(page.getByText(Offline.newVersion)).toHaveCount(0);

    published = true;
    await page.reload();
    await expect(page.getByText(Offline.newVersion)).toBeVisible();
    await expect(page.locator('meta[name="versao"]')).toHaveCount(0);

    await page.getByRole("button", { name: Offline.reload }).click();
    await expect(page.locator('meta[name="versao"]')).toHaveCount(1);
    await expect(page.getByText(Offline.newVersion)).toHaveCount(0);
  } finally {
    proxy.closeAllConnections();
    await new Promise((resolve) => proxy.close(resolve));
  }
});
