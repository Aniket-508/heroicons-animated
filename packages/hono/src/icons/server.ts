import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "server",
  node: [
    ["path", { "d": "M21.75 17.25v-.228a4.5 4.5 0 0 0-.12-1.03l-2.268-9.64a3.375 3.375 0 0 0-3.285-2.602H7.923a3.375 3.375 0 0 0-3.285 2.602l-2.268 9.64a4.5 4.5 0 0 0-.12 1.03v.228m19.5 0a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3m19.5 0a3 3 0 0 0-3-3H5.25a3 3 0 0 0-3 3" }],
    ["path", { "d": "M18.75 17.25h.008v.008h-.008v-.008Zm-3 0h.008v.008h-.008v-.008Z" }],
  ],
  animation: {"prop":"y","keyframes":[0,-2,0],"duration":0.6},
};

/**
 * @name Server
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Server = createHeroicon(__iconData);

export default Server;
