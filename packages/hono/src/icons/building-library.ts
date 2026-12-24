import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "building-library",
  node: [
    ["path", { "d": "M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18" }],
    ["path", { "d": "M12 6.75h.008v.008H12V6.75Z" }],
    ["path", { "d": "M8.25 12.75v8.25" }],
    ["path", { "d": "M12 12.75v8.25" }],
    ["path", { "d": "M15.75 12.75v8.25" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.3},
};

/**
 * @name BuildingLibrary
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const BuildingLibrary = createHeroicon(__iconData);

export default BuildingLibrary;
