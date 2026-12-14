import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "backspace",
  node: [
    ["path", { "d": "M12 9.75L14.25 12M14.25 12L16.5 14.25M14.25 12L16.5 9.75M14.25 12L12 14.25M9.42051 19.1705L3.04551 12.7955C2.60617 12.3562 2.60617 11.6438 3.04551 11.2045L9.42051 4.82951C9.63149 4.61853 9.91764 4.5 10.216 4.5L19.5 4.5C20.7427 4.5 21.75 5.50736 21.75 6.75V17.25C21.75 18.4926 20.7427 19.5 19.5 19.5H10.216C9.91764 19.5 9.63149 19.3815 9.42051 19.1705Z" }],
  ],
  animation: {"prop":"x","keyframes":[0,-3,0],"duration":0.3},
};

/**
 * @name Backspace
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Backspace = createHeroicon(__iconData);

export default Backspace;
