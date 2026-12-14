import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "squares-plus",
  node: [
    ["path", { "d": "M6 10.5h2.25a2.25 2.25 0 0 0 2.25-2.25V6a2.25 2.25 0 0 0-2.25-2.25H6A2.25 2.25 0 0 0 3.75 6v2.25A2.25 2.25 0 0 0 6 10.5Zm0 9.75h2.25A2.25 2.25 0 0 0 10.5 18v-2.25a2.25 2.25 0 0 0-2.25-2.25H6a2.25 2.25 0 0 0-2.25 2.25V18A2.25 2.25 0 0 0 6 20.25Zm9.75-9.75H18a2.25 2.25 0 0 0 2.25-2.25V6A2.25 2.25 0 0 0 18 3.75h-2.25A2.25 2.25 0 0 0 13.5 6v2.25a2.25 2.25 0 0 0 2.25 2.25Z" }],
    ["path", { "d": "M16.875 13.5v6.75" }],
    ["path", { "d": "M13.5 16.875h6.75" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.2},
};

/**
 * @name SquaresPlus
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const SquaresPlus = createHeroicon(__iconData);

export default SquaresPlus;
