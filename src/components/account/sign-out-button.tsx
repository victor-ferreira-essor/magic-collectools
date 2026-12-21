"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { RequiresConnection } from "@/components/offline/connection-status";
import { authClient } from "@/lib/auth-client";
import { clearDevice } from "@/lib/offline/store";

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
    if (error) {
      setPending(false);
      return;
    }
    // Se falhar, a cópia ainda é apagada quando outra conta entrar neste aparelho.
    await clearDevice().catch(() => undefined);
    router.push("/entrar");
    router.refresh();
  }

  return (
    <RequiresConnection>
      <button
        type="button"
        onClick={signOut}
        disabled={pending}
        className="min-h-8 underline-offset-4 hover:underline disabled:opacity-60"
      >
        {t("signOut")}
      </button>
    </RequiresConnection>
  );
}
