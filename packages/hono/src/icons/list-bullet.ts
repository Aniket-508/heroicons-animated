import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "list-bullet",
  node: [
    ["path", {}],
    ["path", {}],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name ListBullet
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ListBullet = createHeroicon(__iconData);

export default ListBullet;
