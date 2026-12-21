import { getDb } from "@/server/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await getDb().$queryRaw`SELECT 1`;
    return Response.json({ status: "ok" });
  } catch (error) {
    // Só o tipo do erro: a mensagem pode trazer dados da conexão.
    console.error("Banco indisponível:", error instanceof Error ? error.name : "erro desconhecido");
    return Response.json({ status: "unavailable" }, { status: 503 });
  }
}
