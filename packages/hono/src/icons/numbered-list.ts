import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "numbered-list",
  node: [
    ["path", {}],
    ["path", {}],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name NumberedList
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const NumberedList = createHeroicon(__iconData);

export default NumberedList;
