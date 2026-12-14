import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "italic",
  node: [
    ["path", { "d": "M5.248 20.246H9.05m0 0h3.696m-3.696 0 5.893-16.502m0 0h-3.697m3.697 0h3.803" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name Italic
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Italic = createHeroicon(__iconData);

export default Italic;
