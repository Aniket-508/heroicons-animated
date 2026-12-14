import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "minus-circle",
  node: [
    ["path", { "d": "M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" }],
    ["path", { "d": "M15 12H9" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name MinusCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const MinusCircle = createHeroicon(__iconData);

export default MinusCircle;
