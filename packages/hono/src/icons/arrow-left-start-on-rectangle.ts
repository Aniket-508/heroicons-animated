import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-left-start-on-rectangle",
  node: [
    ["path", { "d": "M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15" }],
    ["path", { "d": "M5.25 15l-3-3m0 0 3-3m-3 3H15" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name ArrowLeftStartOnRectangle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowLeftStartOnRectangle = createHeroicon(__iconData);

export default ArrowLeftStartOnRectangle;
