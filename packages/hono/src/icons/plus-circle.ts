import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "plus-circle",
  node: [
    ["path", { "d": "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z" }],
    ["path", { "d": "M12 9v6" }],
    ["path", { "d": "M9 12h6" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.2},
};

/**
 * @name PlusCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const PlusCircle = createHeroicon(__iconData);

export default PlusCircle;
