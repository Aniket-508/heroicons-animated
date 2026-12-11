import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "h1",
  node: [
    ["path", { "d": "M2.243 4.493v7.5m0 0v7.502m0-7.501h10.5m0-7.5v7.5m0 0v7.501" }],
    ["path", { "d": "M17.244 10.868l2.25-1.5v10.126h-2.25m2.25 0h2.25" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name H1
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const H1 = createHeroicon(__iconData);

export default H1;
