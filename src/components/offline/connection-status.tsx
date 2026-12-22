"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { useOnline } from "./use-online";

export function ConnectionStatus() {
  const t = useTranslations("Offline");
  const online = useOnline();

  // Fica sempre na página para o leitor de tela anunciar a mudança.
  return (
    <div role="status">
      {!online && (
        <p className="bg-amber-100 px-4 py-1.5 text-center text-sm font-medium text-amber-950 dark:bg-amber-950 dark:text-amber-100">
          {t("noConnection")}
        </p>
      )}
    </div>
  );
}

/** Envolve toda ação que grava dados: sem conexão, ela fica desabilitada e diz o motivo. */
export function RequiresConnection({ children }: { children: ReactNode }) {
  const t = useTranslations("Offline");
  const online = useOnline();

  return (
    <div className="flex flex-col">
      <fieldset disabled={!online} className="contents">
        {children}
      </fieldset>
      {!online && (
        <span className="text-xs text-zinc-600 dark:text-zinc-400">{t("requiresConnection")}</span>
      )}
    </div>
  );
}
