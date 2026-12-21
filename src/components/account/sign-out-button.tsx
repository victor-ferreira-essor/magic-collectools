"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const t = useTranslations("Header");
  const router = useRouter();
  const [pending, setPending] = useState(false);

  // Páginas não podem gravar cookies; esta consulta é que renova a sessão com o uso.
  useEffect(() => {
    void authClient.getSession().catch(() => undefined);
  }, []);

  async function signOut() {
    setPending(true);
    const { error } = await authClient.signOut().catch(() => ({ error: {} }));
    setPending(false);
    if (error) return;
    router.push("/entrar");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={pending}
      className="min-h-11 underline-offset-4 hover:underline disabled:opacity-60"
    >
      {t("signOut")}
    </button>
  );
}
