import Link from "next/link";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { ConnectionStatus } from "./offline/connection-status";

export function SiteHeader({ children }: { children?: ReactNode }) {
  const t = useTranslations("App");

  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-semibold">
          {t("name")}
        </Link>
        {children && <div className="flex min-w-0 items-center gap-4 text-sm">{children}</div>}
      </div>
      <ConnectionStatus />
    </header>
  );
}
