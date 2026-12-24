import createHeroicon from "../create-heroicon";
import { states } from "../states/microphone";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "microphone",
  node: [
    ["path", { "d": "M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5" }],
    ["path", { "d": "M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" }],
  ],
  animation: {"prop":"y","keyframes":[0,-3,0,-2,0],"duration":0.6},
  states,
};

/**
 * @name Microphone
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Microphone = createHeroicon(__iconData);

export default Microphone;
