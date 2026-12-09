import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "minus",
  node: [
    ["path", { "d": "M5 12h14" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.3},
};

/**
 * @name Minus
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Minus = createHeroicon(__iconData);

export default Minus;
