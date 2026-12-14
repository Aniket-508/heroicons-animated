import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-right-end-on-rectangle",
  node: [
    ["path", { "d": "M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15" }],
    ["path", { "d": "M12 9l3 3m0 0-3 3m3-3H2.25" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,2,0],"duration":0.5},
};

/**
 * @name ArrowRightEndOnRectangle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowRightEndOnRectangle = createHeroicon(__iconData);

export default ArrowRightEndOnRectangle;
