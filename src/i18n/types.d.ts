import type messages from "@/messages/pt-BR.json";

// Faz o TypeScript recusar chaves que não existem no catálogo.
declare module "next-intl" {
  interface AppConfig {
    Locale: "pt-BR";
    Messages: typeof messages;
  }
}
