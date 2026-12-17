// Starts a Pro purchase: creates a Dodo checkout session for the one Pro
// product and redirects to it; query parameters on old links are ignored.
// Buyers come back to /icons, where the licence key Dodo
// appends unlocks Pro. Needs DODO_API_KEY.
import type { APIRoute } from "astro";

import { CHECKOUT, SITE } from "@/constants";

export const prerender = false;

const DODO = "https://live.dodopayments.com";

export const GET: APIRoute = async ({ redirect }) => {
  const key = process.env.DODO_API_KEY;
  if (!key) {
    return redirect("/pricing", 302);
  }

  const response = await fetch(`${DODO}/checkouts`, {
    body: JSON.stringify({
      product_cart: [{ product_id: CHECKOUT.PRO, quantity: 1 }],
      return_url: `${SITE.URL}/icons`,
    }),
    headers: {
      authorization: `Bearer ${key}`,
      "content-type": "application/json",
    },
    method: "POST",
  });
  if (!response.ok) {
    return redirect("/pricing?checkout=failed", 302);
  }
  const { checkout_url: checkout } = (await response.json()) as {
    checkout_url: string | null;
  };
  return checkout
    ? redirect(checkout, 303)
    : redirect("/pricing?checkout=failed", 302);
};
