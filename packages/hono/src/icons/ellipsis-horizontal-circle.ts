import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "ellipsis-horizontal-circle",
  node: [
    ["path", {}],
    ["path", { "d": "M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.2,1],"duration":0.4},
};

/**
 * @name EllipsisHorizontalCircle
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const EllipsisHorizontalCircle = createHeroicon(__iconData);

export default EllipsisHorizontalCircle;
