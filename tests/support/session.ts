import { randomUUID } from "node:crypto";

import { getAuth } from "@/server/auth";
import { getDb } from "@/server/db";

import { TEST_IP_HEADER } from "./env";

/** Cria uma conta já confirmada e devolve o cookie da sessão, para testar rotas protegidas. */
export async function newSession() {
  const id = randomUUID().slice(0, 8);
  const email = `${id}@example.com`;
  const password = "senha-de-teste-123";
  const post = (path: string, body: object) =>
    getAuth().handler(
      new Request(new URL(`/api/auth${path}`, process.env.BETTER_AUTH_URL), {
        method: "POST",
        headers: {
          origin: process.env.BETTER_AUTH_URL!,
          "content-type": "application/json",
          // Um IP por conta, para o limite de tentativas não afetar outros testes.
          [TEST_IP_HEADER]: `2001:db8:${id.slice(0, 4)}:${id.slice(4)}::1`,
        },
        body: JSON.stringify(body),
      }),
    );

  await post("/sign-up/email", { name: "ignorado", username: `Pessoa_${id}`, email, password });
  const user = await getDb().user.update({ where: { email }, data: { emailVerified: true } });
  const response = await post("/sign-in/email", { email, password });
  if (!response.ok) throw new Error(`login de teste respondeu ${response.status}`);
  const cookie = response.headers
    .getSetCookie()
    .map((value) => value.split(";")[0])
    .join("; ");
  return { userId: user.id, cookie };
}
