import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "equals",
  node: [
    ["path", { "d": "M4.499 8.248h15m-15 7.501h15" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name Equals
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Equals = createHeroicon(__iconData);

export default Equals;
