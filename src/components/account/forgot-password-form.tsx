"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { checkEmail } from "@/lib/account-errors";
import { authClient } from "@/lib/auth-client";

import { AccountPage, Field, FormError, Notice, SubmitButton } from "./ui";
import { useAccountForm } from "./use-account-form";

export function ForgotPasswordForm() {
  const t = useTranslations("Account");
  const [sent, setSent] = useState(false);
  const form = useAccountForm({
    checks: { email: checkEmail },
    send: ({ email }) => authClient.requestPasswordReset({ email, redirectTo: "/redefinir-senha" }),
    onSuccess: () => setSent(true),
  });

  return (
    <AccountPage title={t("forgot.title")}>
      {sent ? (
        <Notice>{t("forgot.done")}</Notice>
      ) : (
        <>
          <p>{t("forgot.intro")}</p>
          <form method="post" noValidate onSubmit={form.onSubmit} className="space-y-5">
            <Field
              name="email"
              type="email"
              label={t("fields.email")}
              autoComplete="email"
              error={form.fieldErrors.email}
            />
            <FormError error={form.formError} />
            <SubmitButton pending={form.pending}>{t("forgot.submit")}</SubmitButton>
          </form>
        </>
      )}
      <p className="text-sm">
        <Link href="/entrar" className="underline underline-offset-4">
          {t("forgot.back")}
        </Link>
      </p>
    </AccountPage>
  );
}
