"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

import type { OfflineCard } from "@/lib/offline/snapshot";
import { readSnapshot } from "@/lib/offline/store";
import { normalizeText } from "@/lib/search";

import { formatSyncedAt } from "./format";
import { useOnline } from "./use-online";

type Copy = NonNullable<Awaited<ReturnType<typeof readSnapshot>>>;

export function OfflineCollection() {
  const t = useTranslations("Offline");
  const locale = useLocale();
  const online = useOnline();
  // `undefined` enquanto lê o aparelho; `null` quando não há cópia.
  const [copy, setCopy] = useState<Copy | null>();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<OfflineCard>();

  useEffect(() => {
    readSnapshot().then(setCopy, () => setCopy(null));
  }, []);

  const cards = useMemo(() => {
    const wanted = normalizeText(query);
    return (copy?.cards ?? [])
      .filter((card) => normalizeText(card.name).includes(wanted))
      .sort((a, b) => a.name.localeCompare(b.name, locale));
  }, [copy, query, locale]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
      {online && (
        <p>
          {t("online")}{" "}
          <Link href="/colecao" className="underline underline-offset-4">
            {t("openCollection")}
          </Link>
        </p>
      )}
      {copy === null && <p>{t("noCopy")}</p>}
      {copy && (
        <>
          <p className="text-zinc-600 dark:text-zinc-400">
            {t("readOnly", { date: formatSyncedAt(copy.syncedAt, locale) })}
          </p>
          {copy.cards.length === 0 ? (
            <p>{t("empty")}</p>
          ) : (
            <>
              <label className="block space-y-1.5">
                <span className="block text-sm font-medium">{t("search")}</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="block min-h-11 w-full rounded-md border border-zinc-400 bg-transparent px-3 text-base dark:border-zinc-600"
                />
              </label>
              <p role="status" className="text-sm text-zinc-600 dark:text-zinc-400">
                {t("count", { count: cards.length })}
              </p>
              <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {cards.map((card) => (
                  <li key={card.id}>
                    <button
                      type="button"
                      onClick={() => setSelected(card)}
                      className="flex min-h-14 w-full items-center justify-between gap-4 py-2 text-left"
                    >
                      <span className="min-w-0">
                        <span className="block font-medium">{card.name}</span>
                        <span className="block text-sm text-zinc-600 dark:text-zinc-400">
                          {card.setName}
                        </span>
                      </span>
                      <span className="tabular-nums">
                        {t("quantity", { quantity: card.quantity })}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
      {selected && <CardDetail card={selected} onClose={() => setSelected(undefined)} />}
    </div>
  );
}

function CardDetail({ card, onClose }: { card: OfflineCard; onClose: () => void }) {
  const t = useTranslations("Offline");
  const dialog = useRef<HTMLDialogElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={card.name}
      onClose={onClose}
      className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-lg bg-white p-4 text-zinc-900 backdrop:bg-black/60 dark:bg-zinc-900 dark:text-zinc-50"
    >
      <div className="space-y-3">
        {card.imageUrl && !imageFailed ? (
          // eslint-disable-next-line @next/next/no-img-element -- o otimizador do Next exige rede
          <img
            src={card.imageUrl}
            alt={card.name}
            onError={() => setImageFailed(true)}
            className="aspect-[488/680] w-full rounded-xl"
          />
        ) : (
          <p className="text-zinc-600 dark:text-zinc-400">{t("noImage")}</p>
        )}
        <div>
          <h2 className="text-lg font-semibold">{card.name}</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{card.setName}</p>
          <p className="text-sm">{t("quantity", { quantity: card.quantity })}</p>
        </div>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="min-h-11 w-full rounded-md border border-zinc-400 font-medium dark:border-zinc-600"
        >
          {t("close")}
        </button>
      </div>
    </dialog>
  );
}
