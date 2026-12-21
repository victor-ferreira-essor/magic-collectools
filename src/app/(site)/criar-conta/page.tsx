import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { SignUpForm } from "@/components/account/sign-up-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Account.signUp");
  return { title: t("title") };
}

export default function SignUpPage() {
  return <SignUpForm />;
}
