import createHeroicon from "../create-heroicon";
import { states } from "../states/clock";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "clock",
  node: [
    ["path", { "d": "M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
  states,
};

/**
 * @name Clock
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Clock = createHeroicon(__iconData);

export default Clock;
