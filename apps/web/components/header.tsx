import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { CommandMenu } from "@/components/command-menu";
import { GithubStarsButton } from "@/components/github-button";
import { HoverIcon, useHoverPlay } from "@/components/hover-icon";
import { Logo } from "@/components/icons";
import { Preferences, SiteMenu } from "@/components/site-menu";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Toaster } from "@/components/ui/sonner";
import { SoundEffects } from "@/components/ui/sound";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
  /** The animated icon's catalog name. */
  icon: string;
}

interface Product extends NavItem {
  description: string;
  badge?: "Pro" | "New";
}

const PRODUCTS: Product[] = [
  {
    description: "Every icon, animated by hand, with sound",
    href: "/icons",
    icon: "squares-2x2",
    label: "Library",
  },
  {
    badge: "Pro",
    description: "Teach your coding agent to draw icons in our style",
    href: "/skill",
    icon: "paint-brush",
    label: "Skill",
  },
  {
    badge: "New",
    description: "Search and add icons from your agent",
    href: "/mcp",
    icon: "command-line",
    label: "MCP",
  },
];

const NAV_LINKS: NavItem[] = [
  { href: "/docs", icon: "book-open", label: "Docs" },
  { href: "/pricing", icon: "currency-dollar", label: "Pricing" },
  { href: "/license", icon: "document-text", label: "License" },
];

const NAV_OPEN = "data-blume-nav-open";
const LG = "(min-width: 64rem)";

// The browser's Pro license, which the Pro overlay (pro/licence.tsx) keeps in
// localStorage and announces with this event when it changes.
const LICENCE_KEY = "ha-pro-licence";
const LICENCE_EVENT = "ha-pro-licence";

const readSignedIn = () => {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(LICENCE_KEY) ?? "null"
    );
    return (
      typeof stored === "object" &&
      stored !== null &&
      "session" in stored &&
      Boolean(stored.session)
    );
  } catch {
    return false;
  }
};

const subscribeLicence = (onChange: () => void) => {
  window.addEventListener(LICENCE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(LICENCE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

/** Whether this browser holds a Pro session; false in the server render. */
const useSignedIn = () =>
  useSyncExternalStore(subscribeLicence, readSignedIn, () => false);

const isCurrent = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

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

const ProductBadge = ({ badge }: { badge: Product["badge"] }) =>
  badge ? (
    <Badge variant={badge === "Pro" ? "pro" : "default"}>{badge}</Badge>
  ) : null;

/** A product in the Products dropdown: its icon, name and one line on it. */
const ProductRow = ({
  product,
  pathname,
}: {
  product: Product;
  pathname: string;
}) => {
  const { bind, playing } = useHoverPlay();
  return (
    <a
      aria-current={isCurrent(pathname, product.href) ? "page" : undefined}
      className="hover:bg-muted focus-visible:bg-muted aria-[current=page]:bg-muted flex items-start gap-3 rounded-xl p-2.5 outline-none"
      href={product.href}
      {...bind}
    >
      <span className="bg-card shadow-edge flex size-9 shrink-0 items-center justify-center rounded-lg">
        <HoverIcon className="size-5" name={product.icon} playing={playing} />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="flex items-center gap-2 text-sm font-medium">
          {product.label}
          <ProductBadge badge={product.badge} />
        </span>
        <span className="text-muted-foreground text-sm">
          {product.description}
        </span>
      </span>
    </a>
  );
};

const NAV_LINK =
  "text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground data-popup-open:text-foreground px-3 font-medium";

/** Library, Skill and MCP, under one trigger that opens on hover or click. */
const ProductsMenu = ({ pathname }: { pathname: string }) => {
  const { bind, playing } = useHoverPlay();
  const current = PRODUCTS.some(({ href }) => isCurrent(pathname, href));
  return (
    <Popover>
      <PopoverTrigger
        closeDelay={120}
        delay={60}
        openOnHover
        render={
          <Button
            aria-current={current ? "page" : undefined}
            className={cn(NAV_LINK, "group/products gap-1 pr-1.5")}
            variant="ghost"
            {...bind}
          >
            Products
            <HoverIcon
              className="size-3.5 transition-transform group-data-popup-open/products:rotate-180"
              name="chevron-down"
              playing={playing}
            />
          </Button>
        }
      />
      <PopoverContent
        align="start"
        className="flex w-88 flex-col gap-0.5 rounded-2xl p-1.5"
        initialFocus={(openType) => openType === "keyboard"}
        sideOffset={8}
      >
        {PRODUCTS.map((product) => (
          <ProductRow
            key={product.href}
            pathname={pathname}
            product={product}
          />
        ))}
      </PopoverContent>
    </Popover>
  );
};

/**
 * The one call to action: Log in, or Account once this browser holds a Pro
 * session. Both labels share one grid cell, so the button keeps the wider
 * one's width and doesn't shift when the session is read after hydration.
 */
const AccountButton = ({ className }: { className?: string }) => {
  const signedIn = useSignedIn();
  const { bind, playing } = useHoverPlay();
  return (
    <a
      className={cn(buttonVariants(), "px-3.5", className)}
      href={signedIn ? "/account" : "/login"}
      {...bind}
    >
      <HoverIcon
        className="size-4"
        name={signedIn ? "user-circle" : "arrow-right-end-on-rectangle"}
        playing={playing}
      />
      <span className="grid">
        <span
          aria-hidden={signedIn}
          className={cn("col-start-1 row-start-1", signedIn && "invisible")}
        >
          Log in
        </span>
        <span
          aria-hidden={!signedIn}
          className={cn("col-start-1 row-start-1", !signedIn && "invisible")}
        >
          Account
        </span>
      </span>
    </a>
  );
};

/** A link in the mobile drawer; its animated icon plays while hovered or focused. */
const DrawerLink = ({
  item,
  pathname,
}: {
  item: NavItem & { badge?: Product["badge"] };
  pathname: string;
}) => {
  const { bind, playing } = useHoverPlay();
  return (
    <a
      aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
      className="text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground flex h-9 items-center gap-2 rounded-md px-2.5 text-sm transition-colors aria-[current=page]:font-medium"
      href={item.href}
      {...bind}
    >
      <HoverIcon className="size-4" name={item.icon} playing={playing} />
      {item.label}
      {item.badge && (
        <span className="ml-auto">
          <ProductBadge badge={item.badge} />
        </span>
      )}
    </a>
  );
};

const DrawerToggle = ({ inDocs, open }: { inDocs: boolean; open: boolean }) => {
  const { bind, playing } = useHoverPlay();
  return (
    <Button
      aria-controls="blume-nav-drawer"
      aria-expanded="false"
      aria-label="Toggle navigation"
      className={inDocs ? "lg:hidden" : "md:hidden"}
      data-blume-nav-toggle=""
      onClick={toggleDocsNav}
      size="icon"
      variant="outline"
      {...bind}
    >
      <HoverIcon
        className="size-4"
        key={open ? "close" : "open"}
        name={open ? "x-mark" : "bars-3"}
        playing={playing}
      />
    </Button>
  );
};

const Header = ({ pathname: initial = "" }: { pathname?: string }) => {
  const pathname = usePathname(initial);
  // Pages with a Blume sidebar: docs, the changelog, blog posts and comparisons.
  const inDocs =
    pathname.startsWith("/docs") ||
    pathname.startsWith("/changelog") ||
    pathname.startsWith("/blog/") ||
    pathname.startsWith("/compare/");
  // The docs and the library fill the window, so the header lines up with them.
  const fullWidth = pathname.startsWith("/docs") || pathname === "/icons";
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
        <div
          className={cn(
            "mx-auto flex h-full w-full items-center gap-2 px-3 sm:px-6",
            !fullWidth && "max-w-[1240px]"
          )}
        >
          <a
            aria-label="Heroicons Animated - Home"
            className="focus-visible:outline-primary flex shrink-0 items-center gap-2 font-sans text-base font-medium focus-visible:outline-1 focus-visible:outline-offset-4"
            href="/"
          >
            {/* The mark alone, until the wordmark joins it at `lg`, matches
                the header's buttons. */}
            <Logo className="text-primary w-7 lg:w-[18px]" />
            <span className="hidden lg:inline">heroicons-animated</span>
          </a>
          <nav
            aria-label="Main"
            className="ml-2 hidden items-center gap-0.5 md:flex lg:ml-4"
          >
            <ProductsMenu pathname={pathname} />
            {NAV_LINKS.map(({ href, label }) => (
              <a
                aria-current={isCurrent(pathname, href) ? "page" : undefined}
                className={cn(buttonVariants({ variant: "ghost" }), NAV_LINK)}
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
            <AccountButton className="hidden sm:inline-flex" />
            <SiteMenu className="hidden md:inline-flex" />
            {/* The site's navigation below `md`, where the tab bar is
                hidden, and the docs sidebar too below `lg` on docs pages:
                Blume's drawer, as its own header opens it. */}
            <DrawerToggle inDocs={inDocs} open={docsNavOpen} />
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
            <AccountButton className="w-full" />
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
            <p className="text-muted-foreground px-2.5 pb-1 text-xs font-medium">
              Products
            </p>
            <ul className="m-0 flex list-none flex-col gap-px p-0">
              {PRODUCTS.map((item) => (
                <li key={item.href}>
                  <DrawerLink item={item} pathname={pathname} />
                </li>
              ))}
            </ul>
            <ul className="m-0 mt-3 flex list-none flex-col gap-px p-0">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <DrawerLink item={item} pathname={pathname} />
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
