const ANALYTIC_EVENT = {
  HEADER_GITHUB: "header-github",
  ICON_COPY: "icon-copy",
  ICON_DOWNLOAD: "icon-download",
  ICON_COPY_TERMINAL: "icon-copy-terminal",
  ICON_OPEN_IN_V0: "icon-open-in-v0",
} as const;

type AnalyticEvent = (typeof ANALYTIC_EVENT)[keyof typeof ANALYTIC_EVENT];

// Umami loads only in production builds (the `analytics` adapter in
// blume.config.ts), so `window.umami` is absent in dev and before it loads.
const track = (
  event: AnalyticEvent,
  data?: Record<string, string | number | boolean>
) => {
  window.umami?.track(event, data);
};

export { ANALYTIC_EVENT, track };
