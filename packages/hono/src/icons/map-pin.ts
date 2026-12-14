import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "map-pin",
  node: [
    ["path", { "d": "M15 10.5C15 12.1569 13.6569 13.5 12 13.5C10.3431 13.5 9 12.1569 9 10.5C9 8.84315 10.3431 7.5 12 7.5C13.6569 7.5 15 8.84315 15 10.5Z" }],
    ["path", { "d": "M19.5 10.5C19.5 17.6421 12 21.75 12 21.75C12 21.75 4.5 17.6421 4.5 10.5C4.5 6.35786 7.85786 3 12 3C16.1421 3 19.5 6.35786 19.5 10.5Z" }],
  ],
  animation: {"prop":"y","keyframes":[0,-4,0],"duration":0.4},
};

/**
 * @name MapPin
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const MapPin = createHeroicon(__iconData);

export default MapPin;
