/** Icon categories in sidebar order. */
export const CATEGORIES = [
  { id: "arrows", label: "Arrows" },
  { id: "interface", label: "Interface" },
  { id: "layout", label: "Layout" },
  { id: "text-editing", label: "Text & editing" },
  { id: "communication", label: "Communication" },
  { id: "files", label: "Files & folders" },
  { id: "media", label: "Media" },
  { id: "commerce", label: "Commerce & finance" },
  { id: "charts", label: "Charts & data" },
  { id: "development", label: "Development" },
  { id: "devices", label: "Devices & connectivity" },
  { id: "people", label: "People" },
  { id: "security", label: "Security" },
  { id: "status", label: "Status & alerts" },
  { id: "time", label: "Time & calendar" },
  { id: "places", label: "Places & travel" },
  { id: "weather", label: "Weather & nature" },
  { id: "objects", label: "Objects & tools" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];
