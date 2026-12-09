import { GitHubLogoIcon } from "@radix-ui/react-icons";

import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LINK, PRO, SITE } from "@/constants";
import { cn } from "@/lib/utils";

const GROUPS = [
  {
    links: [
      { href: "/icons", label: "Icon library" },
      { href: "/pricing", label: "Pricing" },
      { href: `${LINK.GITHUB}/issues/new`, label: "Request an icon" },
    ],
    title: "Icons",
  },
  {
    links: [
      { href: "/docs", label: "Docs" },
      { href: "/docs/getting-started/installation", label: "Installation" },
      {
        href: "/docs/getting-started/shadcn-registry",
        label: "shadcn registry",
      },
      { href: "/docs/pro", label: "Pro" },
      { href: "/llms.txt", label: "llms.txt" },
    ],
    title: "Resources",
  },
  {
    links: [
      { href: LINK.GITHUB, label: "GitHub" },
      { href: LINK.TWITTER, label: "X" },
      { href: `mailto:${SITE.EMAIL}`, label: "Contact" },
    ],
    title: "More",
  },
  {
    links: [
      { href: "/license", label: "License" },
      { href: "/terms", label: "Terms of service" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/refunds", label: "Refund policy" },
    ],
    title: "Legal",
  },
];

// The year the page was built.
const YEAR = new Date().getFullYear();

const isExternal = (href: string) => href.startsWith("http");

/** The X mark. */
const XLogoIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const SOCIALS = [
  { href: LINK.GITHUB, icon: GitHubLogoIcon, label: "GitHub" },
  { href: LINK.TWITTER, icon: XLogoIcon, label: "X" },
];

/** Laid out after Pikaicons' footer: what it is, where to go, and the mark. */
const SiteFooter = () => (
  <footer className="overflow-hidden pt-20">
    <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-[1fr_auto]">
        <div className="max-w-[320px]">
          <a
            className="flex items-center gap-2 font-sans text-lg font-semibold tracking-[-0.02em]"
            href="/"
          >
            <Logo className="text-primary w-7" />
            {SITE.NAME}
          </a>
          <p className="text-muted-foreground mt-4 font-sans text-sm/relaxed">
            {PRO.ICONS.toLocaleString("en-US")} Heroicons-style icons, animated
            by hand with Motion. The Heroicons are free and MIT licensed; Pro
            adds every style, corner and sound.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 sm:gap-16">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <p className="text-muted-foreground font-sans text-[13px]">
                {group.title}
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a
                      className="text-foreground hover:text-primary font-sans text-[15px] transition-colors"
                      href={link.href}
                      {...(isExternal(link.href)
                        ? { rel: "noopener noreferrer", target: "_blank" }
                        : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <Separator className="mt-16" />
      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <p className="text-muted-foreground font-sans text-sm">
          © {YEAR} {SITE.NAME}. Built by{" "}
          <a
            className="text-foreground decoration-border hover:decoration-foreground underline underline-offset-4"
            href={LINK.PORTFOLIO}
            rel="noopener noreferrer"
            target="_blank"
          >
            Aniket
          </a>
          .
        </p>
        <ul className="flex items-center gap-1">
          {SOCIALS.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <a
                aria-label={label}
                className={cn(
                  buttonVariants({ size: "icon", variant: "ghost" }),
                  "text-muted-foreground hover:text-foreground"
                )}
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
    {/* The mark and the wordmark together span the footer's width, fading
        out toward the page's edge. */}
    <div className="[container-type:inline-size] mx-auto w-full max-w-[1600px] px-4 sm:px-6">
      <div
        aria-hidden="true"
        className="mt-4 -mb-[0.24em] flex flex-nowrap items-end justify-between gap-[0.04em] [mask-image:linear-gradient(to_bottom,black_35%,transparent_95%)] text-[20.1cqw] leading-none whitespace-nowrap text-neutral-200 select-none dark:text-white/[0.06]"
      >
        <Logo className="mb-[0.16em] h-[0.78em] w-auto shrink-0" type="tone" />
        <span className="shrink-0 font-sans font-semibold tracking-[-0.06em]">
          heroicons
        </span>
      </div>
    </div>
  </footer>
);

export { SiteFooter };
