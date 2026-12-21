import { describe, expect, it } from "vitest";

import { parseEnv } from "./env";

const valid = { DATABASE_URL: "postgresql://user:pass@localhost:5432/db" };

function errorMessage(source: Record<string, string | undefined>) {
  try {
    parseEnv(source);
  } catch (error) {
    return String(error);
  }
  throw new Error("parseEnv deveria ter falhado");
}

describe("parseEnv", () => {
  it("aceita um ambiente completo", () => {
    expect(parseEnv(valid)).toEqual(valid);
  });

  it.each([undefined, ""])("cita o nome da variável ausente (%j)", (value) => {
    expect(errorMessage({ DATABASE_URL: value })).toContain("DATABASE_URL (ausente)");
  });

  it("nunca mostra o valor de uma variável inválida", () => {
    const message = errorMessage({ DATABASE_URL: "mysql://user:s3nh4-secreta@host/db" });

    expect(message).toContain("DATABASE_URL (inválida)");
    expect(message).not.toContain("s3nh4-secreta");
    expect(message).not.toContain("mysql");
  });
});
