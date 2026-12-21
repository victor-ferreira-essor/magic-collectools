import { parseEnv } from "@/server/env";

try {
  parseEnv(process.env);
} catch (error) {
  // Sem isto, o Next segue no ar respondendo 500 a tudo.
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
