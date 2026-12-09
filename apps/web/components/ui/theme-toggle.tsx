import { MoonIcon, SunIcon } from "@heroicons-animated/react";
import type { MoonIconHandle, SunIconHandle } from "@heroicons-animated/react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useSyncExternalStore } from "react";
import { useHotkeys } from "react-hotkeys-hook";

import { Button } from "@/components/ui/button";

const KEYS = ["ctrl+u", "meta+u"];

// The localStorage key Blume's pre-paint theme script reads.
const THEME_STORAGE_KEY = "blume-theme";

const ICON_VARIANTS = {
  initial: { opacity: 0, scale: 0.6, filter: "blur(3px)" },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, scale: 0.6, filter: "blur(3px)" },
};

// Blume owns the theme: its head script sets `data-theme` on <html> before
// paint (and again after every client-router swap), so the toggle reads that
// attribute rather than keeping its own copy.
const subscribeToTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
};

const getIsDark = () => document.documentElement.dataset.theme === "dark";

const getServerIsDark = () => false;

const setTheme = (theme: "light" | "dark") => {
  // Suppress transitions for the swap so every element changes at once.
  const style = document.createElement("style");
  style.append(
    document.createTextNode("*,*::before,*::after{transition:none!important}")
  );
  document.head.append(style);
  document.documentElement.dataset.theme = theme;
  // Force a style flush before transitions come back.
  // oxlint-disable-next-line no-unused-expressions -- reading forces the flush
  window.getComputedStyle(document.documentElement).opacity;
  setTimeout(() => style.remove(), 1);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage blocked: the choice holds for this page only.
  }
};

// Nothing to subscribe to: the value only flips once, at hydration.
// oxlint-disable-next-line no-empty-function -- no unsubscribe work
const subscribeNever = () => () => {};

const ThemeToggle = () => {
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getIsDark,
    getServerIsDark
  );
  const sunRef = useRef<SunIconHandle>(null);
  const moonRef = useRef<MoonIconHandle>(null);
  // False in the server render and during hydration, true after.
  const mounted = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  );

  const nextTheme = isDark ? "light" : "dark";

  useHotkeys(
    KEYS,
    () => {
      setTheme(nextTheme);
    },
    { preventDefault: true }
  );

  const handleMouseEnter = () => {
    sunRef.current?.startAnimation();
    moonRef.current?.startAnimation();
  };

  const handleMouseLeave = () => {
    sunRef.current?.stopAnimation();
    moonRef.current?.stopAnimation();
  };

  return (
    <Button
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      onClick={() => setTheme(nextTheme)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      size="icon-lg"
      suppressHydrationWarning
      variant="outline"
    >
      <AnimatePresence initial={false} mode="popLayout">
        {mounted && (
          <motion.span
            animate="animate"
            className="flex items-center justify-center"
            exit="exit"
            initial="initial"
            key={isDark ? "moon" : "sun"}
            transition={{
              duration: 0.15,
              ease: "easeOut",
            }}
            variants={ICON_VARIANTS}
          >
            {isDark ? (
              <MoonIcon aria-hidden="true" ref={moonRef} size={16} />
            ) : (
              <SunIcon aria-hidden="true" ref={sunRef} size={16} />
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </Button>
  );
};

export { ThemeToggle };
