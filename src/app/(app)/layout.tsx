import type { ReactNode } from "react";

import { SignOutButton } from "@/components/account/sign-out-button";
import { PageMain } from "@/components/page-main";
import { SiteHeader } from "@/components/site-header";
import { requireUser } from "@/server/session";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();

  return (
    <>
      <SiteHeader>
        <span className="truncate">{user.username}</span>
        <SignOutButton />
      </SiteHeader>
      <PageMain>{children}</PageMain>
    </>
  );
}
