declare global {
  interface Window {
    umami?: {
      track: (
        eventName: string,
        eventData?: Record<string, string | number | boolean>
      ) => void;
    };
  }
}

// A module, so `declare global` augments Window.
// oxlint-disable-next-line unicorn/require-module-specifiers
export {};
