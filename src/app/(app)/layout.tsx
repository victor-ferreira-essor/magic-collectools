import type { ReactNode } from "react";

import { SignOutButton } from "@/components/account/sign-out-button";
import { CollectionSync } from "@/components/offline/collection-sync";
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
      <PageMain>
        {children}
        <CollectionSync userId={user.id} />
      </PageMain>
    </>
  );
}
