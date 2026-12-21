import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { OfflineCollection } from "@/components/offline/offline-collection";
import { PageMain } from "@/components/page-main";
import { SiteHeader } from "@/components/site-header";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Offline");
  return { title: t("title") };
}

// Estática e sem dados: fica guardada no aparelho e lê a cópia local da coleção.
export default function OfflinePage() {
  return (
    <>
      <SiteHeader />
      <PageMain>
        <OfflineCollection />
      </PageMain>
    </>
  );
}
