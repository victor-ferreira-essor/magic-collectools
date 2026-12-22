import { cardsReady, searchCards, toSearchText } from "@/server/cards/search";
import { withUser } from "@/server/session";

const MIN_LETTERS = 2;

/** Cartas por parte do nome, em inglês ou impresso: `?nome=`. */
export const GET = withUser(async (request) => {
  const name = toSearchText(new URL(request.url).searchParams.get("nome") ?? "");
  if ([...name].length < MIN_LETTERS) {
    return Response.json({ code: "NAME_TOO_SHORT" }, { status: 400 });
  }
  if (!(await cardsReady())) return Response.json({ code: "CARDS_NOT_READY" }, { status: 503 });

  return Response.json(await searchCards(name));
});
