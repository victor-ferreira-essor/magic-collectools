import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { getUser } from "@/server/session";

export default async function HomePage() {
  if (await getUser(await headers())) redirect("/colecao");

  const app = await getTranslations("App");
  const t = await getTranslations("Home");

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        {t("title")}
      </h1>
      <p className="text-lg text-zinc-700 dark:text-zinc-300">{app("description")}</p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/criar-conta"
          className="inline-flex min-h-11 items-center rounded-md bg-zinc-900 px-5 font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          {t("signUp")}
        </Link>
        <Link
          href="/entrar"
          className="inline-flex min-h-11 items-center rounded-md border border-zinc-400 px-5 font-medium dark:border-zinc-600"
        >
          {t("signIn")}
        </Link>
      </div>
    </div>
  );
}
