import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "cake",
  node: [
    ["path", { "d": "M12 8.25c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513m3 3.879-1.5.75a3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0L3 16.5m15-3.379a48.474 48.474 0 0 0-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 0 1 3 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 0 1 6 13.12" }],
    ["path", { "d": "M9 8.25v-1.5" }],
    ["path", { "d": "M12 8.25v-1.5" }],
    ["path", { "d": "M15 8.25v-1.5" }],
    ["path", { "d": "M9.265 3.11a.375.375 0 1 1-.53 0L9 2.845l.265.265Z" }],
    ["path", { "d": "M12.265 3.11a.375.375 0 1 1-.53 0L12 2.845l.265.265Z" }],
    ["path", { "d": "M15.265 3.11a.375.375 0 1 1-.53 0L15 2.845l.265.265Z" }],
  ],
  animation: {"prop":"scale","keyframes":[0,1.3,1],"duration":0.25},
};

/**
 * @name Cake
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Cake = createHeroicon(__iconData);

export default Cake;
