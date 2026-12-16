import {
  Bars3Icon,
  BookOpenIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  Squares2X2Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { CommandMenu } from "@/components/command-menu";
import { GithubStarsButton } from "@/components/github-button";
import { Logo } from "@/components/icons";
import { AccountMenuItem, Preferences, SiteMenu } from "@/components/site-menu";
import { Button, buttonVariants } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { SoundEffects } from "@/components/ui/sound";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/icons", label: "Icons", icon: Squares2X2Icon },
  { href: "/docs", label: "Docs", icon: BookOpenIcon },
  { href: "/pricing", label: "Pricing", icon: CurrencyDollarIcon },
  { href: "/license", label: "License", icon: DocumentTextIcon },
];

const NAV_OPEN = "data-blume-nav-open";
const LG = "(min-width: 64rem)";

// Blume's docs sidebar becomes a drawer below `lg`, opened by toggling
// `data-blume-nav-open` on <html>; Blume's layout script handles the rest
// (inert page, Escape, `aria-expanded`). Its header normally does this, and
// this header replaces it.
const toggleDocsNav = () => {
  const root = document.documentElement;
  const header = document.querySelector("header[data-blume-header]");
  if (header) {
    root.style.setProperty(
      "--blume-drawer-top",
      `${header.getBoundingClientRect().bottom}px`
    );
  }
  root.toggleAttribute(NAV_OPEN);
};

const closeDocsNav = () => document.documentElement.removeAttribute(NAV_OPEN);

// The header persists across client-router navigations, so it follows the
// route itself instead of reading it once. It starts from the path the
// server rendered, so the docs menu button and the current link are there
// from the first paint instead of appearing at hydration.
const usePathname = (initial: string) => {
  const [pathname, setPathname] = useState(initial);

  useEffect(() => {
    const update = () => setPathname(window.location.pathname);
    update();
    document.addEventListener("astro:page-load", update);
    return () => document.removeEventListener("astro:page-load", update);
  }, []);

  return pathname;
};

/** Whether the docs drawer is open: the attribute Blume's script and this header toggle. */
const useDocsNavOpen = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const observer = new MutationObserver(() =>
      setOpen(root.hasAttribute(NAV_OPEN))
    );
    observer.observe(root, { attributeFilter: [NAV_OPEN] });
    return () => observer.disconnect();
  }, []);

  return open;
};

/**
 * A click on Blume's backdrop (its other `data-blume-nav-toggle`, which
 * Blume's own header would handle) closes the drawer.
 */
const closeFromBackdrop = (event: MouseEvent) => {
  const target = event.target as Element | null;
  const toggle = target?.closest("[data-blume-nav-toggle]");
  if (toggle && !toggle.closest("header[data-blume-header]")) {
    closeDocsNav();
  }
};

const useCloseDocsNav = () => {
  // A new page, the sidebar coming back at `lg`, or the backdrop closes the
  // drawer.
  useEffect(() => {
    const wide = window.matchMedia(LG);
    wide.addEventListener("change", closeDocsNav);
    document.addEventListener("astro:page-load", closeDocsNav);
    document.addEventListener("click", closeFromBackdrop);
    return () => {
      wide.removeEventListener("change", closeDocsNav);
      document.removeEventListener("astro:page-load", closeDocsNav);
      document.removeEventListener("click", closeFromBackdrop);
    };
  }, []);
};

const Header = ({ pathname: initial = "" }: { pathname?: string }) => {
  const pathname = usePathname(initial);
  const inDocs = pathname.startsWith("/docs");
  const docsNavOpen = useDocsNavOpen();
  // Rebuilt by every client-router swap, so looked up as it opens.
  const drawer = docsNavOpen
    ? document.querySelector<HTMLElement>("[data-blume-nav-drawer]")
    : null;
  useCloseDocsNav();

  return (
    // Interface sounds for the whole page: the header is on every page and
    // persists across navigations, and the listener watches the document.
    <SoundEffects>
      <header
        className="bg-background/80 sticky top-0 z-40 h-(--header-height) backdrop-blur-lg"
        data-blume-header=""
      >
        <div className="mx-auto flex h-full w-full max-w-[1600px] items-center gap-2 px-4 sm:gap-3 sm:px-6">
          <a
            aria-label="Heroicons Animated - Home"
            className="focus-visible:outline-primary flex shrink-0 items-center gap-2 font-sans text-base font-medium focus-visible:outline-1 focus-visible:outline-offset-4"
            href="/"
          >
            {/* The mark alone, until the wordmark joins it at `lg`, matches
                the header's buttons. */}
            <Logo className="text-primary w-8 lg:w-[18px]" />
            <span className="hidden lg:inline">heroicons-animated</span>
          </a>
          <nav
            aria-label="Main"
            className="ml-2 hidden items-center gap-0.5 md:flex lg:ml-4"
          >
            {NAV_LINKS.map(({ href, label }) => (
              <a
                aria-current={pathname.startsWith(href) ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "lg" }),
                  "text-muted-foreground aria-[current=page]:text-foreground px-2.5 font-normal"
                )}
                href={href}
                key={href}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <CommandMenu />
            <GithubStarsButton />
            <a
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-foreground text-background hover:bg-foreground/85 px-4"
              )}
              href="/pricing"
            >
              {/* "Pro" where the header is short of room. */}
              <span className="md:hidden">Pro</span>
              <span className="hidden md:inline">Get Pro</span>
            </a>
            <SiteMenu className="hidden md:inline-flex" />
            {/* The site's navigation below `md`, where the tab bar is
                hidden, and the docs sidebar too below `lg` on docs pages:
                Blume's drawer, as its own header opens it. */}
            <Button
              aria-controls="blume-nav-drawer"
              aria-expanded="false"
              aria-label="Toggle navigation"
              className={inDocs ? "lg:hidden" : "md:hidden"}
              data-blume-nav-toggle=""
              onClick={toggleDocsNav}
              size="icon-lg"
              variant="outline"
            >
              {docsNavOpen ? (
                <XMarkIcon aria-hidden="true" />
              ) : (
                <Bars3Icon aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </header>
      {/* The site's links, rendered into Blume's drawer while it is open.
          They come first, as Blume lists its section tabs; outside the docs
          they are all the drawer holds. Below `md`, where the ⋮ menu is
          hidden, the account and the preferences sit at the drawer's foot. */}
      {docsNavOpen &&
        drawer &&
        createPortal(
          // Sticky at the drawer's foot; the negative margins undo the
          // drawer's padding so the border and fill run edge to edge.
          <div
            className="border-border bg-popover sticky bottom-0 -mx-3 -mb-3 flex flex-col gap-1 border-t px-3 pt-4 pb-3 md:hidden"
            data-site-drawer-foot=""
          >
            {AccountMenuItem && <AccountMenuItem variant="button" />}
            <Preferences className="px-2.5" />
          </div>,
          drawer
        )}
      {docsNavOpen &&
        drawer &&
        createPortal(
          <nav
            aria-label="Site"
            className="border-border mb-4 border-b pb-4 md:hidden"
            data-only={inDocs ? undefined : ""}
            data-site-nav=""
          >
            <ul className="m-0 flex list-none flex-col gap-px p-0">
              {NAV_LINKS.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <a
                    aria-current={
                      pathname.startsWith(href) ? "page" : undefined
                    }
                    className="text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground flex items-center gap-2 rounded-[0.65rem] px-2.5 py-1.5 text-sm transition-colors aria-[current=page]:font-medium"
                    href={href}
                  >
                    <Icon aria-hidden="true" className="size-4 shrink-0" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>,
          drawer
        )}
      <Toaster position="bottom-center" />
    </SoundEffects>
  );
};

export { Header };
