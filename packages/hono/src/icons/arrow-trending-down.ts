import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "arrow-trending-down",
  node: [
    ["path", { "d": "M2.25 6L9 12.75L13.2862 8.46383C15.3217 10.0166 16.8781 12.23 17.5919 14.8941L18.3684 17.7919" }],
    ["path", { "d": "M18.3684 17.7919L21.5504 12.2806M18.3684 17.7919L12.857 14.6099" }],
  ],
  animation: {"prop":"translateX","keyframes":[0,2,0],"duration":0.3},
};

/**
 * @name ArrowTrendingDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArrowTrendingDown = createHeroicon(__iconData);

export default ArrowTrendingDown;
