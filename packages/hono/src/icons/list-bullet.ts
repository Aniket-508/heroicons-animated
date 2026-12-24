import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "list-bullet",
  node: [
    ["path", { "d": "M3.75 6.75H3.7575V6.7575H3.75V6.75ZM4.125 6.75C4.125 6.95711 3.95711 7.125 3.75 7.125C3.54289 7.125 3.375 6.95711 3.375 6.75C3.375 6.54289 3.54289 6.375 3.75 6.375C3.95711 6.375 4.125 6.54289 4.125 6.75Z" }],
    ["path", { "d": "M8.25 6.75H20.25" }],
    ["path", { "d": "M3.75 12H3.7575V12.0075H3.75V12ZM4.125 12C4.125 12.2071 3.95711 12.375 3.75 12.375C3.54289 12.375 3.375 12.2071 3.375 12C3.375 11.7929 3.54289 11.625 3.75 11.625C3.95711 11.625 4.125 11.7929 4.125 12Z" }],
    ["path", { "d": "M8.25 12H20.25" }],
    ["path", { "d": "M3.75 17.25H3.7575V17.2575H3.75V17.25ZM4.125 17.25C4.125 17.4571 3.95711 17.625 3.75 17.625C3.54289 17.625 3.375 17.4571 3.375 17.25C3.375 17.0429 3.54289 16.875 3.75 16.875C3.95711 16.875 4.125 17.0429 4.125 17.25Z" }],
    ["path", { "d": "M8.25 17.25H20.25" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name ListBullet
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ListBullet = createHeroicon(__iconData);

export default ListBullet;
