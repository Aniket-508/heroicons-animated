import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "bell-slash",
  node: [
    ["path", { "d": "M9.143 17.082a24.248 24.248 0 0 0 3.844.148m-3.844-.148a23.856 23.856 0 0 1-5.455-1.31 8.964 8.964 0 0 0 2.3-5.542m3.155 6.852a3 3 0 0 0 5.667 1.97m1.965-2.277L21 21m-4.225-4.225a23.81 23.81 0 0 0 3.536-1.003A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6.53 6.53m10.245 10.245L6.53 6.53M3 3l3.53 3.53" }],
  ],
  animation: {"prop":"x","keyframes":[0,-1.68,1.68,-1.68,1.68,0],"duration":0.6},
};

/**
 * @name BellSlash
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const BellSlash = createHeroicon(__iconData);

export default BellSlash;
