import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "check",
  node: [
    ["path", { "d": "m4.5 12.75 6 6 9-13.5" }],
  ],
  animation: {"prop":"scale","keyframes":[0.5,1],"duration":0.4},
};

/**
 * @name Check
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Check = createHeroicon(__iconData);

export default Check;
