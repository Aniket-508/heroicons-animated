import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-uturn-up",
  node: [
    ["path", { "d": "M15 3v12a6 6 0 0 1-12 0v-3" }],
    ["path", { "d": "m9 9 6-6m0 0 6 6m-6-6" }],
  ],
  animation: {"prop":"y","keyframes":[0,-1.5,0],"duration":0.45},
};

/**
 * @name ArrowUturnUp
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowUturnUp = createHeroicon(__iconData);

export default ArrowUturnUp;
