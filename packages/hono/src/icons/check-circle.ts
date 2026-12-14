import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "check-circle",
  node: [
    ["path", { "d": "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" }],
    ["path", { "d": "M9 12.75 11.25 15 15 9.75" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name CheckCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CheckCircle = createHeroicon(__iconData);

export default CheckCircle;
