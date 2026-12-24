import createHeroicon from "../create-heroicon";
import { states } from "../states/paper-airplane";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "paper-airplane",
  node: [
    ["path", { "d": "M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" }],
  ],
  animation: {"prop":"scale","keyframes":[1,0.8,1,1,1],"duration":1.2},
  states,
};

/**
 * @name PaperAirplane
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const PaperAirplane = createHeroicon(__iconData);

export default PaperAirplane;
