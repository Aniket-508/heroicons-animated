import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "magnifying-glass-plus",
  node: [
    ["path", { "d": "m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" }],
    ["path", { "d": "M10.5 7.5v6" }],
    ["path", { "d": "M7.5 10.5h6" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.2},
};

/**
 * @name MagnifyingGlassPlus
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const MagnifyingGlassPlus = createHeroicon(__iconData);

export default MagnifyingGlassPlus;
