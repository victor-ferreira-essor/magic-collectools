import { useTranslations } from "next-intl";

export default function HomePage() {
  const app = useTranslations("App");
  const t = useTranslations("Home");

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        {t("title")}
      </h1>
      <p className="text-lg text-zinc-700 dark:text-zinc-300">{app("description")}</p>
      <p className="text-zinc-600 dark:text-zinc-400">{t("status")}</p>
    </div>
  );
}
