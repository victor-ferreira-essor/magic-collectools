/** Data e hora no fuso do aparelho. */
export const formatSyncedAt = (iso: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { dateStyle: "short", timeStyle: "short" }).format(new Date(iso));
