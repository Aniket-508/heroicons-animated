import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-top-right-on-square",
  node: [
    ["path", { "d": "M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5" }],
    ["path", { "d": "M7.5 16.5L21 3m0 0h-5.25M21 3v5.25" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,2,0],"duration":0.5},
};

/**
 * @name ArrowTopRightOnSquare
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowTopRightOnSquare = createHeroicon(__iconData);

export default ArrowTopRightOnSquare;
