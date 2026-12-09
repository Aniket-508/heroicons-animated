import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "forward",
  node: [
    ["path", { "d": "M3 8.689c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 0 1 0 1.954l-7.108 4.061A1.125 1.125 0 0 1 3 16.811V8.69ZM12.75 8.689c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 0 1 0 1.954l-7.108 4.061a1.125 1.125 0 0 1-1.683-.977V8.69Z" }],
  ],
  animation: {"prop":"rotate","keyframes":[0,-10,0,0],"duration":0.5},
};

/**
 * @name Forward
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Forward = createHeroicon(__iconData);

export default Forward;
