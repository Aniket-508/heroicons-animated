import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "folder-plus",
  node: [
    ["path", { "d": "M10.94 4.19a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" }],
    ["path", { "d": "M12 10.5v6" }],
    ["path", { "d": "M9 13.5h6" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.2},
};

/**
 * @name FolderPlus
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const FolderPlus = createHeroicon(__iconData);

export default FolderPlus;
