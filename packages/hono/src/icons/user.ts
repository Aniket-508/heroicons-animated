import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "user",
  node: [
    ["path", { "d": "M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name User
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const User = createHeroicon(__iconData);

export default User;
