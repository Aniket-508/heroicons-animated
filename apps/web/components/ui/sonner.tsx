import {
  ArrowPathIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { Toaster as Sonner } from "sonner";
import type { ExternalToast, ToasterProps } from "sonner";

/** Follows the site's `data-theme` attribute, which the theme toggle sets. */
const useSiteTheme = (): ToasterProps["theme"] => {
  const [theme, setTheme] = useState<ToasterProps["theme"]>("light");

  useEffect(() => {
    const root = document.documentElement;
    const read = () =>
      setTheme(root.dataset.theme === "dark" ? "dark" : "light");
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return theme;
};

// Two names for one keyframe: switching between them replays the bump.
const BUMPS = ["toast-bump-a", "toast-bump-b"] as const;
let bumps = 0;

/**
 * Options that show a toast under `id`, or, when one is already up, update
 * it in place with a quick scale bump: Sonner replaces a toast whose id it
 * already shows, so repeated copies never stack.
 */
const inPlace = (id: string): ExternalToast => {
  bumps += 1;
  return { className: BUMPS[bumps % 2], id };
};

/** Toasts are one short line, centred: an icon, a message, at most one action. */
const Toaster = ({ ...props }: ToasterProps) => {
  const theme = useSiteTheme();

  return (
    <Sonner
      className="toaster group"
      icons={{
        success: <CheckCircleIcon className="text-primary size-5" />,
        info: <InformationCircleIcon className="size-5" />,
        warning: <ExclamationTriangleIcon className="size-5 text-amber-500" />,
        error: <XCircleIcon className="text-destructive size-5" />,
        loading: <ArrowPathIcon className="size-5 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "calc(var(--radius) + 6px)",
        } as React.CSSProperties
      }
      theme={theme}
      toastOptions={{
        classNames: {
          actionButton:
            "!bg-primary !text-primary-foreground hover:!bg-primary/85 !ml-3 !h-7 !rounded-lg !px-3 !text-[13px] !font-medium",
          // One line: a long name ("Copied arrow-left-start-on-rectangle
          // as React Native TS") truncates instead of overflowing the toast.
          content: "min-w-0",
          description: "!text-muted-foreground",
          icon: "shrink-0",
          title: "!font-medium truncate",
          toast: "font-sans",
        },
      }}
      {...props}
    />
  );
};

export { inPlace, Toaster };
