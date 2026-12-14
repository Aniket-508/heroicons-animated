import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bars-arrow-up",
  node: [
    ["path", { "d": "M3 4.5h14.25M3 9h9.75M3 13.5h5.25" }],
    ["path", { "d": "M13.5 12.75L17.25 9L21 12.75M17.25 9v12" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,-2,0],"duration":0.5},
};

/**
 * @name BarsArrowUp
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const BarsArrowUp = createHeroicon(__iconData);

export default BarsArrowUp;
