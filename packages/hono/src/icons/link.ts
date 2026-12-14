import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "link",
  node: [
    ["path", { "d": "M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,-5,0],"duration":0.5},
};

/**
 * @name Link
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Link = createHeroicon(__iconData);

export default Link;
