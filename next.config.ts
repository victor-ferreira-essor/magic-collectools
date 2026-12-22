import type { NextConfig } from "next";
import { withSerwist } from "@serwist/turbopack";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Só a imagem Docker usa o modo standalone; `next start` não funciona com ele.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  poweredByHeader: false,
  // Os links de confirmação e recuperação levam um token, que não pode ir para o log.
  logging: { incomingRequests: { ignore: [/token=/, /reset-password/] } },
  // Impedem o `next dev` de criar e reescrever um AGENTS.md no repositório.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default withSerwist(withNextIntl(nextConfig));
