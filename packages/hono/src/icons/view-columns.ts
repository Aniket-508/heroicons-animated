import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "view-columns",
  node: [
    ["path", { "d": "M4.125 19.5h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z" }],
    ["path", { "d": "M9 4.5v15" }],
    ["path", { "d": "M15 4.5v15" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.3},
};

/**
 * @name ViewColumns
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ViewColumns = createHeroicon(__iconData);

export default ViewColumns;
