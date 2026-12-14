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

import { GithubStarsButton } from "@/components/github-button";
import { Logo } from "@/components/icons";
import { SiteMenu } from "@/components/site-menu";
import { Button, buttonVariants } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { SoundEffects } from "@/components/ui/sound";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/icons", label: "Icons", icon: Squares2X2Icon },
  { href: "/docs", label: "Docs", icon: BookOpenIcon },
  { href: "/pricing", label: "Pricing", icon: CurrencyDollarIcon },
  // In the footer too, so phones drop it for room.
  { href: "/license", label: "License", icon: DocumentTextIcon, wide: true },
];

const NAV_OPEN = "data-blume-nav-open";
const LG = "(min-width: 64rem)";

// Blume's docs sidebar becomes a drawer below `lg`, opened by toggling
// `data-blume-nav-open` on <html>; Blume's layout script handles the rest
// (inert page, Escape, `aria-expanded`). Its header normally does this, and
// this header replaces it.
const toggleDocsNav = () => {
  const root = document.documentElement;
  const header = document.querySelector("[data-blume-header]");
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

const useCloseDocsNav = () => {
  // A new page, or the sidebar coming back at `lg`, closes the drawer.
  useEffect(() => {
    const wide = window.matchMedia(LG);
    wide.addEventListener("change", closeDocsNav);
    document.addEventListener("astro:page-load", closeDocsNav);
    return () => {
      wide.removeEventListener("change", closeDocsNav);
      document.removeEventListener("astro:page-load", closeDocsNav);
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
          {inDocs && (
            <Button
              aria-controls="blume-nav-drawer"
              aria-expanded="false"
              aria-label="Toggle docs navigation"
              className="lg:hidden"
              data-blume-nav-toggle=""
              onClick={toggleDocsNav}
              size="icon-lg"
              variant="ghost"
            >
              <Bars3Icon aria-hidden="true" />
            </Button>
          )}
          <a
            aria-label="Heroicons Animated - Home"
            className="focus-visible:outline-primary flex shrink-0 items-center gap-2 font-sans text-lg focus-visible:outline-1 focus-visible:outline-offset-4"
            href="/"
          >
            <Logo className="text-primary w-8" />
            <span className="hidden lg:inline">heroicons-animated</span>
          </a>
          <nav
            aria-label="Main"
            className="bg-secondary/60 mx-auto flex items-center gap-0.5 rounded-xl p-1"
          >
            {NAV_LINKS.map(({ href, label, icon: Icon, wide }) => (
              <a
                aria-current={pathname.startsWith(href) ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "lg" }),
                  "text-muted-foreground aria-[current=page]:bg-card aria-[current=page]:text-foreground rounded-lg px-2.5 aria-[current=page]:shadow-[0_1px_2px_rgb(0_0_0/0.06),0_4px_12px_-4px_rgb(0_0_0/0.1)] sm:px-3.5 dark:aria-[current=page]:shadow-none",
                  wide && "hidden sm:inline-flex"
                )}
                href={href}
                key={href}
              >
                <Icon aria-hidden="true" className="hidden sm:block" />
                {label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden md:block">
              <GithubStarsButton />
            </div>
            <a
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-foreground text-background hover:bg-foreground/85 hidden px-4 sm:inline-flex"
              )}
              href="/pricing"
            >
              Get Pro
            </a>
            <SiteMenu />
          </div>
        </div>
      </header>
      {/* The open drawer covers the header and its menu button, so it gets
          the icon library sheet's close button, in the same corner. It is
          rendered into the drawer: Blume makes everything else inert while
          the drawer is open, this island included. */}
      {docsNavOpen &&
        drawer &&
        createPortal(
          <Button
            aria-label="Close docs navigation"
            className="absolute top-3 right-3 lg:hidden"
            onClick={closeDocsNav}
            size="icon-sm"
            variant="ghost"
          >
            <XMarkIcon aria-hidden="true" />
          </Button>,
          drawer
        )}
      <Toaster position="bottom-center" />
    </SoundEffects>
  );
};

export { Header };
