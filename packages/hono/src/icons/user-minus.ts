import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "user-minus",
  node: [
    ["path", { "d": "M13.75 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM4 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 10.374 21c-2.331 0-4.512-.645-6.374-1.766Z" }],
    ["path", { "d": "M22 10.5h-6" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name UserMinus
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const UserMinus = createHeroicon(__iconData);

export default UserMinus;
