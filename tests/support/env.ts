import { loadEnvConfig } from "@next/env";

export const TEST_IP_HEADER = "x-test-ip";

/**
 * Ambiente dos testes. Usa um banco à parte (com o sufixo dado), para nunca mexer nos dados de
 * desenvolvimento, e o mesmo Mailpit do ambiente local.
 */
export function testEnv(suffix: string) {
  loadEnvConfig(process.cwd());
  if (!process.env.DATABASE_URL) throw new Error("Defina DATABASE_URL. Veja o .env.example.");

  const url = new URL(process.env.DATABASE_URL);
  if (!url.pathname.endsWith(suffix)) url.pathname += suffix;

  return {
    DATABASE_URL: url.href,
    BETTER_AUTH_SECRET: "valor-fixo-usado-somente-nos-testes",
    BETTER_AUTH_URL: "http://localhost:3100",
    EMAIL_SERVER_HOST: "127.0.0.1",
    EMAIL_SERVER_PORT: process.env.MAILPIT_SMTP_PORT ?? "1025",
    EMAIL_SERVER_USER: "",
    EMAIL_SERVER_PASSWORD: "",
    EMAIL_FROM: "Magic Collectools <nao-responda@example.com>",
    TRUSTED_IP_HEADER: TEST_IP_HEADER,
    CARDS_SYNC: "off",
  };
}
