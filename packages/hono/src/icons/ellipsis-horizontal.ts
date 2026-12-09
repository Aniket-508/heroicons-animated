import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "ellipsis-horizontal",
  node: [
    ["path", {}],
  ],
  animation: {"prop":"scale","keyframes":[1,1.3,1],"duration":0.4},
};

/**
 * @name EllipsisHorizontal
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const EllipsisHorizontal = createHeroicon(__iconData);

export default EllipsisHorizontal;
