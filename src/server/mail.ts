import "server-only";

import { createTranslator } from "next-intl";
import { createTransport, type Transporter } from "nodemailer";

import { defaultLocale } from "@/i18n/config";
import messages from "@/messages/pt-BR.json";

import { parseEnv } from "./env";

type Mail = { to: string; subject: string; text: string; html: string };

const globalForMail = globalThis as typeof globalThis & { mail?: Transporter };

function getTransport() {
  const env = parseEnv(process.env);
  globalForMail.mail ??= createTransport({
    host: env.EMAIL_SERVER_HOST,
    port: env.EMAIL_SERVER_PORT,
    secure: env.EMAIL_SERVER_PORT === 465,
    // Com usuário e senha, recusa enviar as credenciais sem criptografia.
    requireTLS: Boolean(env.EMAIL_SERVER_USER),
    auth: env.EMAIL_SERVER_USER
      ? { user: env.EMAIL_SERVER_USER, pass: env.EMAIL_SERVER_PASSWORD }
      : undefined,
  });
  return globalForMail.mail;
}

/** Não registra o conteúdo: as mensagens levam links que dão acesso à conta. */
export async function sendMail(mail: Mail) {
  await getTransport().sendMail({ from: parseEnv(process.env).EMAIL_FROM, ...mail });
}

type AccountMail = "verifyEmail" | "resetPassword" | "existingAccount";

export function sendAccountMail(kind: AccountMail, to: string, username: string, url: string) {
  const t = createTranslator({ locale: defaultLocale, messages, namespace: "Emails" });
  const greeting = t("greeting", { username });
  const body = t(`${kind}.body`);
  const footer = t(`${kind}.footer`);

  return sendMail({
    to,
    subject: t(`${kind}.subject`),
    text: [greeting, body, url, footer].join("\n\n"),
    html: [
      `<p>${escapeHtml(greeting)}</p>`,
      `<p>${escapeHtml(body)}</p>`,
      `<p><a href="${escapeHtml(url)}">${escapeHtml(t(`${kind}.action`))}</a></p>`,
      `<p>${escapeHtml(footer)}</p>`,
    ].join("\n"),
  });
}

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}
