import type { ComponentType } from "react";

import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";

// The Pro account (the sign-in form when signed out) and member badge pages,
// when `pnpm site` in the Pro repo has pulled Pro into `pro/` (see
// scripts/pull-pro.mjs). A free build has no accounts, so these pages point
// to pricing instead.
const pulled = import.meta.glob<Record<string, ComponentType>>(
  ["../pro/account.tsx", "../pro/badge.tsx"],
  { eager: true }
);
const proPage = (name: string) =>
  Object.values(pulled).find((module) => name in module)?.[name];

const ProAccount = proPage("AccountPage");
const ProBadge = proPage("BadgePage");

const Unavailable = () => (
  <section className="view-container flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
    <h1 className="font-sans text-3xl font-semibold">
      Pro accounts aren&apos;t part of this build
    </h1>
    <a className={buttonVariants({ size: "lg" })} href="/pricing">
      See Pro
    </a>
  </section>
);

const page = (Pro: ComponentType | undefined, footer: boolean) => {
  const Page = () => (
    <div className="not-prose" data-site-page>
      {Pro ? <Pro /> : <Unavailable />}
      {footer && <SiteFooter />}
    </div>
  );
  return Page;
};

const AccountPage = page(ProAccount, true);
const BadgePage = page(ProBadge, false);

export { AccountPage, BadgePage };
