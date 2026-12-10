import { GitHubLogoIcon } from "@radix-ui/react-icons";

import { Logo } from "@/components/logo";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LINK, SITE } from "@/constants";
import { cn } from "@/lib/utils";

const GROUPS = [
  {
    links: [
      { href: "/icons", label: "Icons" },
      { href: "/docs", label: "Docs" },
      { href: "/pricing", label: "Pricing" },
      { href: "/contact?topic=request", label: "Request an icon" },
    ],
    title: "Product",
  },
  {
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/compare", label: "Compare" },
      { href: "/changelog", label: "Changelog" },
      { href: "/llms.txt", label: "llms.txt" },
    ],
    title: "Resources",
  },
  {
    links: [
      { href: "/about", label: "About" },
      { href: "/brand", label: "Brand" },
      { href: "/contact", label: "Contact" },
      { href: "/sponsor", label: "Sponsor" },
    ],
    title: "Company",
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
          {/* The mark and name exactly as the header draws them. */}
          <a
            aria-label="Heroicons Animated - Home"
            className="focus-visible:outline-primary flex w-fit items-center gap-2 font-sans text-lg focus-visible:outline-1 focus-visible:outline-offset-4"
            href="/"
          >
            <Logo className="text-primary w-8" />
            {SITE.NAME}
          </a>
          <p className="text-muted-foreground mt-3 font-sans text-sm">
            Heroicons and an extended set in their style, animated by hand, with
            sound.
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
      <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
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
    {/* The shield mascots at their print workshop, along the foot of the page. */}
    <div className="mx-auto w-full max-w-[1600px]">
      <img
        alt=""
        // Blume zooms images inside `.prose` on click, adding a class the
        // server render doesn't have; this one is decoration.
        data-no-zoom=""
        className="pointer-events-none block h-auto w-full select-none"
        decoding="async"
        draggable={false}
        height={523}
        loading="lazy"
        src="/footer-illustration.png"
        width={1568}
      />
    </div>
  </footer>
);

export { SiteFooter };
