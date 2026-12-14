import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "no-symbol",
  node: [
    ["path", { "d": "M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636" }],
    ["path", { "d": "M18.364 18.364L5.636 5.636" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.1,1],"duration":0.3},
};

/**
 * @name NoSymbol
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const NoSymbol = createHeroicon(__iconData);

export default NoSymbol;
