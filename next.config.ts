import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Impedem o `next dev` de criar e reescrever um AGENTS.md no repositório.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default withNextIntl(nextConfig);
