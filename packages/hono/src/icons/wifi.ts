import createHeroicon from "../create-heroicon";
import { states } from "../states/wifi";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "wifi",
  node: [
    ["path", { "d": "M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0" }],
    ["path", { "d": "M8.288 15.038a5.25 5.25 0 0 1 7.424 0" }],
    ["path", { "d": "M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0" }],
    ["path", { "d": "M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
  states,
};

/**
 * @name Wifi
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Wifi = createHeroicon(__iconData);

export default Wifi;
