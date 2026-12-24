import createHeroicon from "../create-heroicon";
import { states } from "../states/lock-closed";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "lock-closed",
  node: [
    ["path", { "d": "M16.5 10.5V6.75C16.5 4.26472 14.4853 2.25 12 2.25C9.51472 2.25 7.5 4.26472 7.5 6.75V10.5" }],
    ["path", { "d": "M6.75 21.75H17.25C18.4926 21.75 19.5 20.7426 19.5 19.5V12.75C19.5 11.5074 18.4926 10.5 17.25 10.5H6.75C5.50736 10.5 4.5 11.5074 4.5 12.75V19.5C4.5 20.7426 5.50736 21.75 6.75 21.75Z" }],
  ],
  animation: {"prop":"rotate","keyframes":[-3,2,-2,1,0],"duration":0.3},
  states,
};

/**
 * @name LockClosed
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const LockClosed = createHeroicon(__iconData);

export default LockClosed;
