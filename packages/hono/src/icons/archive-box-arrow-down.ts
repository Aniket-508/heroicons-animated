import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "archive-box-arrow-down",
  node: [
    ["path", { "d": "M19.6246 18.1321C19.5546 19.3214 18.5698 20.25 17.3785 20.25H6.62154C5.43022 20.25 4.44538 19.3214 4.37542 18.1321" }],
    ["path", { "d": "M20.25 7.5L19.6246 18.1321" }],
    ["path", { "d": "M3.75 7.5L4.37542 18.1321" }],
    ["path", { "d": "M12 10.5V17.25" }],
    ["path", { "d": "M12 17.25L9 14.25" }],
    ["path", { "d": "M12 17.25L15 14.25" }],
    ["path", { "d": "M3.375 7.5H20.625C21.2463 7.5 21.75 6.99632 21.75 6.375V4.875C21.75 4.25368 21.2463 3.75 20.625 3.75H3.375C2.75368 3.75 2.25 4.25368 2.25 4.875V6.375C2.25 6.99632 2.75368 7.5 3.375 7.5Z" }],
  ],
  animation: {"prop":"scale","keyframes":[1,1.06,1],"duration":0.4},
};

/**
 * @name ArchiveBoxArrowDown
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ArchiveBoxArrowDown = createHeroicon(__iconData);

export default ArchiveBoxArrowDown;
