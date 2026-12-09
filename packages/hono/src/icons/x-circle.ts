import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "x-circle",
  node: [
    ["path", { "d": "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" }],
    ["path", { "d": "m9.75 9.75 4.5 4.5" }],
    ["path", { "d": "m14.25 9.75-4.5 4.5" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name XCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const XCircle = createHeroicon(__iconData);

export default XCircle;
