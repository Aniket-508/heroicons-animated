import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "divide",
  node: [
    ["path", { "d": "M4.49902 11.9983H19.4987" }],
    ["path", { "d": "M11.9992 5.24808H12.0067V5.25558H11.9992V5.24808Z" }],
    ["path", { "d": "M12.3742 5.24808C12.3742 5.45521 12.2063 5.62312 11.9992 5.62312C11.7921 5.62312 11.6242 5.45521 11.6242 5.24808C11.6242 5.04096 11.7921 4.87305 11.9992 4.87305C12.2063 4.87305 12.3742 5.04096 12.3742 5.24808Z" }],
    ["path", { "d": "M11.9998 18.7509H12.0073V18.7584H11.9998V18.7509Z" }],
    ["path", { "d": "M12.3748 18.7509C12.3748 18.9581 12.2069 19.126 11.9998 19.126C11.7927 19.126 11.6248 18.9581 11.6248 18.7509C11.6248 18.5438 11.7927 18.3759 11.9998 18.3759C12.2069 18.3759 12.3748 18.5438 12.3748 18.7509Z" }],
  ],
  animation: {"prop":"y","keyframes":[0,-2,0],"duration":0.4},
};

/**
 * @name Divide
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const Divide = createHeroicon(__iconData);

export default Divide;
