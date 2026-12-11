import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bars-4",
  node: [
    ["path", {}],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name Bars4
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Bars4 = createHeroicon(__iconData);

export default Bars4;
