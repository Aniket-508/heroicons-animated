import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "plus",
  node: [
    ["path", { "d": "M5 12h14" }],
    ["path", { "d": "M12 5v14" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name Plus
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Plus = createHeroicon(__iconData);

export default Plus;
