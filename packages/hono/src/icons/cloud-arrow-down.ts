import createHeroicon from "../create-heroicon";
import { states } from "../states/cloud-arrow-down";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "cloud-arrow-down",
  node: [
    ["path", { "d": "M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" }],
    ["path", { "d": "M12 9.75v6.75m0 0-3-3m3 3 3-3" }],
  ],
  animation: {"prop":"translateY","keyframes":[0,2,0],"duration":0.5},
  states,
};

/**
 * @name CloudArrowDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CloudArrowDown = createHeroicon(__iconData);

export default CloudArrowDown;
