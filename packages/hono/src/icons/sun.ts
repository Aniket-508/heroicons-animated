import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "sun",
  node: [
    ["circle", { "cx": "12", "cy": "12", "r": "3.75" }],
    ["path", { "d": "M12 3V5.25" }],
    ["path", { "d": "M18.364 5.63604L16.773 7.22703" }],
    ["path", { "d": "M21 12H18.75" }],
    ["path", { "d": "M18.364 18.364L16.773 16.773" }],
    ["path", { "d": "M12 18.75V21" }],
    ["path", { "d": "M7.22703 16.773L5.63604 18.364" }],
    ["path", { "d": "M5.25 12H3" }],
    ["path", { "d": "M7.22703 7.22703L5.63604 5.63604" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.3},
};

/**
 * @name Sun
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Sun = createHeroicon(__iconData);

export default Sun;
