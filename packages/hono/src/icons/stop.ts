import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "stop",
  node: [
    ["path", { "d": "M5.25 7.5A2.25 2.25 0 0 1 7.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,0.9,1],"duration":0.2},
};

/**
 * @name Stop
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Stop = createHeroicon(__iconData);

export default Stop;
