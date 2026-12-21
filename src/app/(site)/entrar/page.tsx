import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { SignInForm, type SignInNotice } from "@/components/account/sign-in-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Account.signIn");
  return { title: t("title") };
}

export default async function SignInPage({ searchParams }: PageProps<"/entrar">) {
  const query = await searchParams;

  // Quando o link de confirmação falha, a API acrescenta `error` ao endereço.
  let notice: SignInNotice | undefined;
  if (query.error) notice = "badLink";
  else if (query.confirmado) notice = "verified";
  else if (query.senha) notice = "passwordChanged";

  return <SignInForm notice={notice} />;
}
