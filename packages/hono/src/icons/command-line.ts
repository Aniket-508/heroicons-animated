import createHeroicon from "../create-heroicon";
import { states } from "../states/command-line";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "command-line",
  node: [
    ["path", { "d": "M5.25 20.25H18.75C19.9926 20.25 21 19.2426 21 18V6C21 4.75736 19.9926 3.75 18.75 3.75H5.25C4.00736 3.75 3 4.75736 3 6V18C3 19.2426 4.00736 20.25 5.25 20.25Z" }],
    ["path", { "d": "M6.75 7.5L9.75 9.75L6.75 12" }],
    ["path", { "d": "M11.25 12H14.25" }],
  ],
  animation: {"prop":"opacity","keyframes":[1,0,1],"duration":0.8},
  states,
};

/**
 * @name CommandLine
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const CommandLine = createHeroicon(__iconData);

export default CommandLine;
