import createHeroicon from "../create-heroicon";
import type { HeroiconData } from "../types";

export const __iconData: HeroiconData = {
  name: "shopping-cart",
  node: [
    ["path", { "d": "M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" }],
  ],
  animation: {"prop":"y","keyframes":[0,-5,0],"duration":0.3},
};

/**
 * @name ShoppingCart
 * @description Animated Heroicon SVG component for Hono (server-rendered).
 */
const ShoppingCart = createHeroicon(__iconData);

export default ShoppingCart;
