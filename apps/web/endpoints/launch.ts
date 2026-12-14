// The launch offer's remaining licences, read from the Dodo discount code's
// usage, for the pricing page's counter and /api/checkout. Cached at the edge
// for a minute. Needs DODO_API_KEY.
import type { APIRoute } from "astro";

import { LAUNCH } from "@/constants";

export const prerender = false;

const DODO = "https://live.dodopayments.com";

interface Launch {
  limit: number;
  /** Licences left at the launch price; 0 once the code is used up. */
  remaining: number;
}

/** How many launch licences are left, or null when Dodo can't be asked. */
const readLaunch = async (): Promise<Launch | null> => {
  const key = process.env.DODO_API_KEY;
  if (!key) {
    return null;
  }
  const response = await fetch(`${DODO}/discounts/${LAUNCH.DISCOUNT_ID}`, {
    headers: { authorization: `Bearer ${key}` },
  });
  if (!response.ok) {
    return null;
  }
  const { times_used: used, usage_limit: limit } = (await response.json()) as {
    times_used: number;
    usage_limit: number | null;
  };
  const cap = limit ?? LAUNCH.LIMIT;
  return { limit: cap, remaining: Math.max(0, cap - used) };
};

export const GET: APIRoute = async () => {
  const launch = await readLaunch();
  return Response.json(launch ?? { limit: LAUNCH.LIMIT, remaining: null }, {
    headers: {
      "cache-control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
};

export { DODO, readLaunch };
export type { Launch };
