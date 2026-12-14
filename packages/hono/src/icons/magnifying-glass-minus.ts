import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "magnifying-glass-minus",
  node: [
    ["path", { "d": "M21 21L15.8033 15.8033M15.8033 15.8033C17.1605 14.4461 18 12.5711 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18C12.5711 18 14.4461 17.1605 15.8033 15.8033Z" }],
    ["path", { "d": "M13.5 10.5H7.5" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name MagnifyingGlassMinus
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const MagnifyingGlassMinus = createHeroicon(__iconData);

export default MagnifyingGlassMinus;
