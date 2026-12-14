import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-right-start-on-rectangle",
  node: [
    ["path", { "d": "M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15" }],
    ["path", { "d": "M18 15l3-3m0 0-3-3m3 3H9" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,2,0],"duration":0.5},
};

/**
 * @name ArrowRightStartOnRectangle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowRightStartOnRectangle = createHeroicon(__iconData);

export default ArrowRightStartOnRectangle;
