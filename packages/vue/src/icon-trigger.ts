/** What plays an icon by itself. */
export type IconTrigger = "hover" | "click" | "mount" | "none";

interface PlayableIcon {
  start: () => void;
  stop: () => void;
}

// How long a click or mount plays an icon before it goes back to rest.
const PLAY_MS = 1200;

/**
 * Plays an icon on its trigger, and returns the function that stops listening.
 * It listens on the closest `[data-heroicon-trigger]` ancestor, or on the icon
 * itself without one. Nothing plays while `isPaused`, or for people who prefer
 * reduced motion.
 */
export const attachTrigger = (
  root: Element,
  trigger: IconTrigger,
  icon: PlayableIcon,
  isPaused: () => boolean = () => false
): (() => void) => {
  const listeners = new AbortController();
  const { signal } = listeners;
  const target = root.closest("[data-heroicon-trigger]") ?? root;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const start = () => {
    if (
      !isPaused() &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      icon.start();
    }
  };
  const stop = () => {
    if (!isPaused()) {
      icon.stop();
    }
  };
  const playOnce = () => {
    clearTimeout(timer);
    start();
    timer = setTimeout(stop, PLAY_MS);
  };

  if (trigger === "hover") {
    target.addEventListener("mouseenter", start, { signal });
    target.addEventListener("mouseleave", stop, { signal });
    // Keyboard focus only: a click also focuses, and the pointer already plays it.
    target.addEventListener(
      "focusin",
      (event) => {
        if ((event.target as Element).matches(":focus-visible")) {
          start();
        }
      },
      { signal }
    );
    target.addEventListener("focusout", stop, { signal });
  } else if (trigger === "click") {
    target.addEventListener("click", playOnce, { signal });
  } else if (trigger === "mount") {
    playOnce();
  }

  return () => {
    clearTimeout(timer);
    listeners.abort();
  };
};
