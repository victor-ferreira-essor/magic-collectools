import { getRequestConfig } from "next-intl/server";

import messages from "@/messages/pt-BR.json";

import { defaultLocale, timeZone } from "./config";

export default getRequestConfig(async () => ({
  locale: defaultLocale,
  timeZone,
  messages,
}));
