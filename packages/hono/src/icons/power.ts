import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "power",
  node: [
    ["path", { "d": "M5.636 5.636a9 9 0 1 0 12.728 0" }],
    ["path", { "d": "M12 3v9" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.05,1],"duration":0.3},
};

/**
 * @name Power
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Power = createHeroicon(__iconData);

export default Power;
