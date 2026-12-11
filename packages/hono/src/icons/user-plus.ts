import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "user-plus",
  node: [
    ["path", { "d": "M13.75 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z" }],
    ["path", { "d": "M18 7.5v6" }],
    ["path", { "d": "M15 10.5h6" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.2},
};

/**
 * @name UserPlus
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const UserPlus = createHeroicon(__iconData);

export default UserPlus;
