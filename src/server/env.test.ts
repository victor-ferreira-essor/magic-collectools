import { describe, expect, it } from "vitest";

import { parseEnv } from "./env";

const valid = {
  DATABASE_URL: "postgresql://user:pass@localhost:5432/db",
  BETTER_AUTH_SECRET: "x".repeat(32),
  BETTER_AUTH_URL: "http://localhost:3000",
  EMAIL_SERVER_HOST: "localhost",
  EMAIL_SERVER_PORT: "1025",
  EMAIL_FROM: "App <app@example.com>",
};

function errorMessage(source: Record<string, string | undefined>) {
  try {
    parseEnv(source);
  } catch (error) {
    return String(error);
  }
  throw new Error("parseEnv deveria ter falhado");
}

describe("parseEnv", () => {
  it("aceita um ambiente completo e trata opcionais vazias como não definidas", () => {
    expect(parseEnv({ ...valid, EMAIL_SERVER_USER: "" })).toEqual({
      ...valid,
      EMAIL_SERVER_PORT: 1025,
      CARDS_SYNC: "on",
    });
  });

  it.each(Object.keys(valid))("cita o nome de %s quando falta ou está vazia", (name) => {
    expect(errorMessage({ ...valid, [name]: undefined })).toContain(`${name} (ausente)`);
    expect(errorMessage({ ...valid, [name]: "" })).toContain(name);
  });

  it("nunca mostra o valor de uma variável inválida", () => {
    const message = errorMessage({
      ...valid,
      DATABASE_URL: "mysql://user:s3nh4-secreta@host/db",
      BETTER_AUTH_SECRET: "segredo-curto",
    });

    expect(message).toContain("DATABASE_URL (inválida), BETTER_AUTH_SECRET (inválida)");
    expect(message).not.toMatch(/s3nh4-secreta|mysql|segredo-curto/);
  });
});
