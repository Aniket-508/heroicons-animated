import createHeroicon from "../create-heroicon";
import { states } from "../states/credit-card";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "credit-card",
  node: [
    ["path", { "d": "M2.25 8.25h19.5M2.25 9h19.5M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" }],
    ["path", { "d": "M5.25 14.25h6" }],
    ["path", { "d": "M5.25 16.5h3" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
  states,
};

/**
 * @name CreditCard
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CreditCard = createHeroicon(__iconData);

export default CreditCard;
