import { startCardSync } from "@/server/cards/sync";
import { parseEnv } from "@/server/env";

try {
  const env = parseEnv(process.env);
  if (env.CARDS_SYNC === "on") startCardSync();
} catch (error) {
  // Sem isto, o Next segue no ar respondendo 500 a tudo.
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
