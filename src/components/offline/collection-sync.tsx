"use client";

import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import type { ImageProgress } from "@/lib/offline/images";
import { syncCollection } from "@/lib/offline/sync";

import { formatSyncedAt } from "./format";

type Status = {
  running: boolean;
  failed: boolean;
  copy?: { syncedAt: string; images: ImageProgress };
};

/** Mantém no aparelho a cópia da coleção para consulta sem internet. */
export function CollectionSync({ userId }: { userId: string }) {
  const t = useTranslations("Offline");
  const locale = useLocale();
  const running = useRef(false);
  const [status, setStatus] = useState<Status>({ running: true, failed: false });

  const sync = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    setStatus((current) => ({ ...current, running: true, failed: false }));
    const failed = await syncCollection(userId, (copy) =>
      setStatus({ running: true, failed: false, copy }),
    ).then(
      () => false,
      () => true,
    );
    running.current = false;
    setStatus((current) => ({ ...current, running: false, failed }));
  }, [userId]);

  useEffect(() => {
    const start = () => void sync();
    start();
    window.addEventListener("online", start);
    return () => window.removeEventListener("online", start);
  }, [sync]);

  const { copy } = status;
  const missing = copy?.images.missing ?? 0;

  return (
    <section
      aria-label={t("copyTitle")}
      className="mt-12 space-y-1 border-t border-zinc-200 pt-4 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
    >
      {copy ? (
        <p>{t("copyReady", { date: formatSyncedAt(copy.syncedAt, locale) })}</p>
      ) : (
        <p>{t(status.failed ? "copyFailed" : "copyRunning")}</p>
      )}
      {copy && copy.images.total > 0 && (
        <p>
          {t("images", { ready: copy.images.total - missing, total: copy.images.total })}
          {!status.running && missing > 0 && ` ${t("imagesMissing", { missing })}`}
        </p>
      )}
      {!status.running && (status.failed || missing > 0) && (
        <button type="button" onClick={sync} className="min-h-11 underline underline-offset-4">
          {t("retry")}
        </button>
      )}
    </section>
  );
}
