import {
  Bars3Icon,
  BookOpenIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";
import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

import { GithubStarsButton } from "@/components/github-button";
import { Logo } from "@/components/logo";
import { Button, buttonVariants } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LINK } from "@/constants";
import { cn } from "@/lib/utils";
import type { AnimatedIconHandle } from "@/types/icon";

interface FilledHeartIconProps {
  size?: number;
  className?: string;
}

const HEART_VARIANTS: Variants = {
  normal: { scale: 1 },
  animate: { scale: [1, 1.08, 1] },
};

const FilledHeartIcon = forwardRef<AnimatedIconHandle, FilledHeartIconProps>(
  ({ className, size = 16 }, ref) => {
    const controls = useAnimation();

    useImperativeHandle(ref, () => ({
      startAnimation: () => controls.start("animate"),
      stopAnimation: () => controls.start("normal"),
    }));

    return (
      <motion.svg
        animate={controls}
        className={cn(className)}
        fill="currentColor"
        height={size}
        initial="normal"
        transition={{
          duration: 0.45,
          repeat: 2,
        }}
        variants={HEART_VARIANTS}
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
      </motion.svg>
    );
  }
);

FilledHeartIcon.displayName = "FilledHeartIcon";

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
// route itself instead of reading it once.
const usePathname = () => {
  const [pathname, setPathname] = useState("");

  useEffect(() => {
    const update = () => setPathname(window.location.pathname);
    update();
    document.addEventListener("astro:page-load", update);
    return () => document.removeEventListener("astro:page-load", update);
  }, []);

  return pathname;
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

const Header = () => {
  const pathname = usePathname();
  const inDocs = pathname.startsWith("/docs");
  useCloseDocsNav();
  const heartRef = useRef<AnimatedIconHandle>(null);

  const handleMouseEnter = useCallback(() => {
    heartRef.current?.startAnimation();
  }, []);

  const handleMouseLeave = useCallback(() => {
    heartRef.current?.stopAnimation();
  }, []);

  return (
    <>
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
            <a
              aria-label="Sponsor Project"
              className={cn(
                buttonVariants({ variant: "outline", size: "icon-lg" }),
                "hidden md:inline-flex"
              )}
              href={LINK.SPONSOR}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              rel="noopener noreferrer"
              target="_blank"
            >
              <FilledHeartIcon
                className="text-primary"
                ref={heartRef}
                size={16}
              />
            </a>
            <ThemeToggle />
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
          </div>
        </div>
      </header>
      <Toaster position="bottom-center" />
    </>
  );
};

export { Header };
