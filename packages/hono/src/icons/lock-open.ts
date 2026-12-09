import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "lock-open",
  node: [
    ["path", { "d": "M13.5 10.5V6.75C13.5 4.26472 15.5147 2.25 18 2.25C20.4853 2.25 22.5 4.26472 22.5 6.75V10.5" }],
    ["path", { "d": "M3.75 21.75H14.25C15.4926 21.75 16.5 20.7426 16.5 19.5V12.75C16.5 11.5074 15.4926 10.5 14.25 10.5H3.75C2.50736 10.5 1.5 11.5074 1.5 12.75V19.5C1.5 20.7426 2.50736 21.75 3.75 21.75Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.05,1],"duration":0.4},
};

/**
 * @name LockOpen
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const LockOpen = createHeroicon(__iconData);

export default LockOpen;
