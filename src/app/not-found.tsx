import Link from "next/link";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-3xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="text-zinc-700 dark:text-zinc-300">{t("description")}</p>
      <Link href="/" className="inline-block underline underline-offset-4">
        {t("backHome")}
      </Link>
    </div>
  );
}
