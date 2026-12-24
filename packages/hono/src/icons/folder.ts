import createHeroicon from "../create-heroicon";
import { states } from "../states/folder";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "folder",
  node: [
    ["path", { "d": "M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" }],
  ],
  animation: {"prop":"y","keyframes":[0,-2,0],"duration":0.4},
  states,
};

/**
 * @name Folder
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Folder = createHeroicon(__iconData);

export default Folder;
