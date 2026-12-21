import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { getDb } from "@/server/db";
import { GET } from "@/app/api/health/route";

describe("GET /api/health", () => {
  beforeEach(resetDb);
  afterEach(async () => {
    await getDb().$disconnect();
    resetDb();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("responde 200 com o banco no ar", async () => {
    const response = await GET();

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok" });
  });

  it("responde 503 sem o banco, sem expor detalhes", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubEnv("DATABASE_URL", "postgresql://alguem:s3nh4-secreta@127.0.0.1:1/db");

    const response = await GET();

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({ status: "unavailable" });
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/s3nh4-secreta|alguem|127\.0\.0\.1/);
  });
});

function resetDb() {
  delete (globalThis as { db?: unknown }).db;
}
