import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ResetPasswordForm } from "@/components/account/reset-password-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Account.reset");
  // O endereço traz o token; não pode vazar para outros sites.
  return { title: t("title"), referrer: "no-referrer" };
}

export default async function ResetPasswordPage({ searchParams }: PageProps<"/redefinir-senha">) {
  const { token } = await searchParams;
  return <ResetPasswordForm token={typeof token === "string" ? token : undefined} />;
}
