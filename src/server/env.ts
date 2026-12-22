import "server-only";

import { z } from "zod";

/** No .env, `NOME=` significa "não definida". */
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === "" ? undefined : value), schema.optional());

// Cada change acrescenta aqui as variáveis que passa a usar.
const envSchema = z.object({
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.url({ protocol: /^https?$/ }),
  EMAIL_SERVER_HOST: z.string().min(1),
  EMAIL_SERVER_PORT: z.coerce.number().int().min(1).max(65535),
  EMAIL_SERVER_USER: optional(z.string()),
  EMAIL_SERVER_PASSWORD: optional(z.string()),
  EMAIL_FROM: z.string().min(1),
  TRUSTED_IP_HEADER: optional(z.string()),
  CARDS_SYNC: z.preprocess((value) => value || undefined, z.enum(["on", "off"]).default("on")),
});

export type Env = z.infer<typeof envSchema>;

/** Lista só os nomes das variáveis com problema; os valores podem ser segredos. */
export function parseEnv(source: Record<string, string | undefined>): Env {
  const result = envSchema.safeParse(source);
  if (result.success) return result.data;

  const names = [...new Set(result.error.issues.map((issue) => String(issue.path[0])))];
  const describe = (name: string) => `${name} (${source[name] ? "inválida" : "ausente"})`;
  throw new Error(
    `Variáveis de ambiente com problema: ${names.map(describe).join(", ")}. Veja o .env.example.`,
  );
}
