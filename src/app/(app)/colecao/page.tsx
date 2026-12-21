import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { requireUser } from "@/server/session";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Collection");
  return { title: t("title") };
}

export default async function CollectionPage() {
  // Cada página confere a sessão: o layout não roda de novo ao navegar.
  await requireUser();
  const t = await getTranslations("Collection");

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
      <p>{t("empty")}</p>
      <p className="text-zinc-600 dark:text-zinc-400">{t("next")}</p>
    </div>
  );
}
