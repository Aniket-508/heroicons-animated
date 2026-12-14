import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "moon",
  node: [
    ["path", { "d": "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,-10,10,-5,5,0],"duration":0.4},
};

/**
 * @name Moon
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Moon = createHeroicon(__iconData);

export default Moon;
