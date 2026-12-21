import "server-only";

import { z } from "zod";

// Cada change acrescenta aqui as variáveis que passa a usar.
const envSchema = z.object({
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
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
