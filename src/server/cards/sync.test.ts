import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { startCardSync, type SyncResult } from "./sync";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

describe("startCardSync", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "log").mockImplementation(() => {});
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  async function delayAfter(sync: () => Promise<SyncResult>) {
    const calls = vi.fn(sync);
    startCardSync(calls);
    await vi.advanceTimersByTimeAsync(0);
    expect(calls).toHaveBeenCalledTimes(1);
    const start = Date.now();
    await vi.advanceTimersToNextTimerAsync();
    expect(calls).toHaveBeenCalledTimes(2);
    // Antes de limpar os timers, que também volta o relógio.
    const delay = Date.now() - start;
    vi.clearAllTimers();
    return delay;
  }

  it("confere uma vez por dia", async () => {
    expect(await delayAfter(async () => "loaded")).toBe(24 * HOUR);
    expect(await delayAfter(async () => "current")).toBe(24 * HOUR);
  });

  it("espera a trava vencer quando há outra carga", async () => {
    expect(await delayAfter(async () => "busy")).toBe(2 * MINUTE);
  });

  it("depois de uma falha, registra só o motivo e tenta de novo em 1 hora", async () => {
    const failing = async () => {
      throw new Error("sem rede");
    };

    expect(await delayAfter(failing)).toBe(HOUR);
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining("sem rede"));
  });

  it("registra a causa de uma falha de rede", async () => {
    await delayAfter(async () => {
      throw new TypeError("fetch failed", { cause: { code: "ENOTFOUND" } });
    });

    expect(console.error).toHaveBeenCalledWith(expect.stringContaining("ENOTFOUND"));
  });

  it("de um erro do banco, registra só o tipo", async () => {
    await delayAfter(async () => {
      const error = new Error("usuário e senha da conexão");
      error.name = "PrismaClientInitializationError";
      throw error;
    });

    const [line] = vi.mocked(console.error).mock.calls[0]!;
    expect(line).toContain("PrismaClientInitializationError");
    expect(line).not.toContain("senha");
  });
});
