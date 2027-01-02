import { lazy, Suspense, useEffect, useState } from "react";

// Loaded when it first opens: most visits never see it.
const ProReminderDialog = lazy(
  () => import("@/components/pro-reminder-dialog")
);

const STORAGE_KEY = "ha-pro-reminder";
/** Time on the browsing pages before it opens. */
const DELAY_MS = 30_000;
/** How long to wait when it would interrupt something. */
const RETRY_MS = 5000;
/** It opens at most once in this long. */
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * The pages for looking at icons: home, the library, categories and the
 * seasonal collections. Never the docs, pricing, legal or account pages.
 */
const BROWSING = /^\/(?:$|(?:icons|categories)(?:\/|$)|[a-z-]+-icons\/?$)/u;

const snoozed = () =>
  Date.now() - Number(localStorage.getItem(STORAGE_KEY)) < SNOOZE_MS;

/** In a background tab, while typing, or with a menu or dialog open. */
const busy = () =>
  document.hidden ||
  Boolean(document.activeElement?.matches("input, textarea, select")) ||
  document.querySelector('[role="dialog"], .command-overlay') !== null;

/** Reminds visitors without a license that Pro exists, once a week at most. */
const ProReminder = ({
  pathname,
  signedIn,
}: {
  pathname: string;
  signedIn: boolean;
}) => {
  // The page it opened on, so navigating away closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const waiting = !signedIn && BROWSING.test(pathname);

  useEffect(() => {
    if (!waiting || snoozed()) {
      return;
    }
    let timer = 0;
    const show = () => {
      if (busy()) {
        timer = window.setTimeout(show, RETRY_MS);
        return;
      }
      // Another tab may have shown it meanwhile.
      if (!snoozed()) {
        localStorage.setItem(STORAGE_KEY, String(Date.now()));
        setOpenedOn(window.location.pathname);
      }
    };
    timer = window.setTimeout(show, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [waiting]);

  return (
    openedOn !== null && (
      <Suspense>
        <ProReminderDialog
          onClose={() => setOpenedOn(null)}
          open={openedOn === pathname}
        />
      </Suspense>
    )
  );
};

export { ProReminder };
