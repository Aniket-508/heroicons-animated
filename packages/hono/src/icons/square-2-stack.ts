import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "square-2-stack",
  node: [
    ["path", { "d": "M16.5 8.25V6a2.25 2.25 0 0 0-2.25-2.25H6A2.25 2.25 0 0 0 3.75 6v8.25A2.25 2.25 0 0 0 6 16.5h2.25" }],
    ["path", { "d": "M16.5 8.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-7.5A2.25 2.25 0 0 1 8.25 18v-1.5m8.25-8.25h-6a2.25 2.25 0 0 0-2.25 2.25v6" }],
  ],
  animation: {"prop":"x","keyframes":[0,1,0],"duration":0.3},
};

/**
 * @name Square2Stack
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Square2Stack = createHeroicon(__iconData);

export default Square2Stack;
