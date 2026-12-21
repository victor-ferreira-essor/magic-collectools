import { setTimeout as sleep } from "node:timers/promises";

type Message = { ID: string; Subject: string };

const api = () => `http://127.0.0.1:${process.env.MAILPIT_WEB_PORT ?? "8025"}/api/v1`;

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`${api()}${path}`);
  if (!response.ok) throw new Error(`Mailpit respondeu ${response.status}`);
  return (await response.json()) as T;
}

export async function mailsTo(email: string): Promise<Message[]> {
  const query = encodeURIComponent(`to:"${email}"`);
  return (await get<{ messages: Message[] }>(`/search?query=${query}`)).messages;
}

/** Espera a mensagem com o assunto dado e devolve seu texto e o link que ela traz. */
export async function waitForMail(email: string, subject: string, position = 0) {
  for (let attempt = 0; attempt < 50; attempt++) {
    // O Mailpit lista da mais nova para a mais antiga.
    const found = (await mailsTo(email)).filter((mail) => mail.Subject === subject).reverse();
    const mail = found[position];
    if (mail) {
      const { Text, HTML } = await get<{ Text: string; HTML: string }>(`/message/${mail.ID}`);
      const link = /https?:\/\/\S+/.exec(Text)?.[0];
      if (!link) throw new Error("A mensagem não traz link");
      return { text: Text, html: HTML, link };
    }
    await sleep(100);
  }
  throw new Error(`Nenhuma mensagem "${subject}" para ${email}`);
}
