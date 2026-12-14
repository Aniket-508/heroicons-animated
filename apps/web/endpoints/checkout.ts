// Starts a Pro purchase: creates a Dodo checkout session for the plan, with
// the launch code applied while licences remain, and redirects to it. Team
// is pay-what-you-want with its 5-seat price as the minimum, so the session
// carries the price for the chosen seats. Buyers come back to /icons, where
// the licence key Dodo appends unlocks Pro. Needs DODO_API_KEY.
import type { APIRoute } from "astro";

import { CHECKOUT, LAUNCH, PRICING, SITE } from "@/constants";
import { DODO, readLaunch } from "@/endpoints/launch";

export const prerender = false;

const MAX_SEATS = 500;

export const GET: APIRoute = async ({ url, redirect }) => {
  const key = process.env.DODO_API_KEY;
  const plan = url.searchParams.get("plan");
  if (!(key && (plan === "personal" || plan === "team"))) {
    return redirect("/pricing", 302);
  }

  const seats = Math.min(
    MAX_SEATS,
    Math.max(
      PRICING.TEAM_SEATS,
      Math.trunc(Number(url.searchParams.get("seats")) || PRICING.TEAM_SEATS)
    )
  );
  const item =
    plan === "personal"
      ? { product_id: CHECKOUT.PERSONAL, quantity: 1 }
      : {
          // In cents: the 5-seat price plus each extra seat.
          amount: Math.round(
            (PRICING.TEAM + (seats - PRICING.TEAM_SEATS) * PRICING.EXTRA_SEAT) *
              100
          ),
          product_id: CHECKOUT.TEAM,
          quantity: 1,
        };
  const launch = await readLaunch();

  const response = await fetch(`${DODO}/checkouts`, {
    body: JSON.stringify({
      // Unknown (Dodo unreachable) still tries the code: Dodo rejects it
      // itself once it is used up.
      ...(launch?.remaining === 0 ? {} : { discount_code: LAUNCH.CODE }),
      product_cart: [item],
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
