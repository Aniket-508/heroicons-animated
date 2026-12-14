import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "shield-exclamation",
  node: [
    ["path", { "d": "M12 1.964A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.25-8.25-3.286Z" }],
    ["path", { "d": "M12 9v3.75" }],
    ["path", { "d": "M12 15.75h.008v.008H12v-.008Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.1,1],"duration":0.8},
};

/**
 * @name ShieldExclamation
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ShieldExclamation = createHeroicon(__iconData);

export default ShieldExclamation;
