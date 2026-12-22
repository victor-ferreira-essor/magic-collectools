import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { getAuth } from "./auth";

export type CurrentUser = { id: string; username: string; email: string };

export async function getUser(requestHeaders: Headers): Promise<CurrentUser | null> {
  const session = await getAuth().api.getSession({ headers: requestHeaders });
  if (!session) return null;

  const { id, name, email } = session.user;
  return { id, username: name, email };
}

/** Para páginas: devolve o usuário ou leva à tela de login. */
export async function requireUser(): Promise<CurrentUser> {
  return (await getUser(await headers())) ?? redirect("/entrar");
}

/**
 * Para rotas de API: só chama o handler com um usuário; sem sessão, responde 401. Repassa o que o
 * Next envia depois do pedido, como os parâmetros da rota.
 */
export function withUser<Rest extends unknown[]>(
  handler: (request: Request, user: CurrentUser, ...rest: Rest) => Promise<Response>,
) {
  return async (request: Request, ...rest: Rest) => {
    const user = await getUser(request.headers);
    if (!user) return Response.json({ code: "UNAUTHORIZED" }, { status: 401 });
    return handler(request, user, ...rest);
  };
}
