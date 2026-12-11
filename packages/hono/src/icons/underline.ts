import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "underline",
  node: [
    ["path", { "d": "M17.995 3.744v7.5a6 6 0 1 1-12 0v-7.5" }],
    ["path", { "d": "M3.745 20.246h16.5" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.1},
};

/**
 * @name Underline
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Underline = createHeroicon(__iconData);

export default Underline;
