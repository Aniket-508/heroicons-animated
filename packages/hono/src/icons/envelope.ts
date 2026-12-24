import createHeroicon from "../create-heroicon";
import { states } from "../states/envelope";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "envelope",
  node: [
    ["path", { "d": "M21.75 6.75V17.25C21.75 18.4926 20.7426 19.5 19.5 19.5H4.5C3.25736 19.5 2.25 18.4926 2.25 17.25V6.75M21.75 6.75C21.75 5.50736 20.7426 4.5 19.5 4.5H4.5C3.25736 4.5 2.25 5.50736 2.25 6.75M21.75 6.75V6.99271C21.75 7.77405 21.3447 8.49945 20.6792 8.90894L13.1792 13.5243C12.4561 13.9694 11.5439 13.9694 10.8208 13.5243L3.32078 8.90894C2.65535 8.49945 2.25 7.77405 2.25 6.99271V6.75" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,-5,5,-3,3,0],"duration":0.5},
  states,
};

/**
 * @name Envelope
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Envelope = createHeroicon(__iconData);

export default Envelope;
