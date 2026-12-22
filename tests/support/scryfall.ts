import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { gzipSync } from "node:zlib";

/** Servidor local com a lista de arquivos e o arquivo de cartas, como os do Scryfall. */
export async function serveScryfall() {
  const state = {
    cards: [] as object[],
    updatedAt: "",
    downloads: 0,
    /** Interrompe o download na metade. */
    cut: false,
    /** Roda antes de o arquivo ser entregue. */
    beforeFile: async () => {},
  };

  const server = createServer(async (request, response) => {
    if (request.url === "/bulk-data") {
      const file = {
        type: "all_cards",
        updated_at: state.updatedAt,
        jsonl_download_uri: `${url}/all-cards.jsonl.gz`,
      };
      return response.end(JSON.stringify({ data: [{ ...file, type: "rulings" }, file] }));
    }
    state.downloads++;
    await state.beforeFile();
    const body = gzipSync(state.cards.map((card) => JSON.stringify(card)).join("\n"));
    if (!state.cut) return response.end(body);
    response.writeHead(200, { "Content-Length": body.length });
    response.write(body.subarray(0, body.length / 2));
    // Dá tempo de a primeira metade ser processada.
    setTimeout(() => response.destroy(), 300);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

  return {
    url,
    state,
    publish(cards: object[], updatedAt: string) {
      state.cards = cards;
      state.updatedAt = updatedAt;
    },
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}
