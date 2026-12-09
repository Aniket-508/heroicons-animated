import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "phone-x-mark",
  node: [
    ["path", { "d": "M17.25 21.75c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 0 1 4.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 0 0-.38 1.21 12.035 12.035 0 0 0 7.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 0 1 1.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 0 1-2.25 2.25h-2.25Z" }],
    ["path", { "d": "M15.75 3.75L20.25 8.25" }],
    ["path", { "d": "M20.25 3.75L15.75 8.25" }],
  ],
  animation: {"prop":"opacity","keyframes":[0,1],"duration":0.4},
};

/**
 * @name PhoneXMark
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const PhoneXMark = createHeroicon(__iconData);

export default PhoneXMark;
