// Live numbers for the sponsor page: pageviews from Umami (last 30 days and
// all time), GitHub stars, and npm downloads of the published packages in the
// last month. Cached at the edge for an hour. Pageviews need UMAMI_API_KEY,
// an Umami Cloud API key (Settings → API keys).
import type { APIRoute } from "astro";

import { LINK, UMAMI_WEBSITE_ID } from "@/constants";

export const prerender = false;

const DAY_MS = 24 * 60 * 60 * 1000;

/** The npm packages whose downloads count, the ones published today. */
const PACKAGES = ["react", "vue", "svelte"].map(
  (name) => `@heroicons-animated/${name}`
);

const REPO = new URL(LINK.GITHUB).pathname.slice(1);

/** Pageviews from `since` until now; from the epoch, all of them. */
const pageviews = async (key: string, since = 0) => {
  const params = new URLSearchParams({
    endAt: String(Date.now()),
    startAt: String(since),
  });
  const response = await fetch(
    `https://api.umami.is/v1/websites/${UMAMI_WEBSITE_ID}/stats?${params.toString()}`,
    { headers: { "x-umami-api-key": key } }
  );
  if (!response.ok) {
    throw new Error(`Umami: ${response.status}`);
  }
  const { pageviews: count } = (await response.json()) as {
    pageviews: number | { value: number };
  };
  // Older Umami versions wrap each stat as `{ value, prev }`.
  return typeof count === "number" ? count : count.value;
};

const stars = async () => {
  const response = await fetch(`https://api.github.com/repos/${REPO}`, {
    headers: process.env.GITHUB_TOKEN
      ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
      : {},
  });
  if (!response.ok) {
    throw new Error(`GitHub: ${response.status}`);
  }
  const { stargazers_count: count } = (await response.json()) as {
    stargazers_count: number;
  };
  return count;
};

const downloads = async () => {
  const counts = await Promise.all(
    PACKAGES.map(async (name) => {
      const response = await fetch(
        `https://api.npmjs.org/downloads/point/last-month/${name}`
      );
      if (!response.ok) {
        throw new Error(`npm: ${response.status}`);
      }
      const { downloads: count } = (await response.json()) as {
        downloads: number;
      };
      return count;
    })
  );
  return counts.reduce((sum, count) => sum + count, 0);
};

/** The stats the sponsor page shows; a source that fails reports null. */
interface Stats {
  pageviewsLastMonth: number | null;
  pageviewsTotal: number | null;
  stars: number | null;
  downloadsLastMonth: number | null;
}

const settle = async (promise: Promise<number>) => {
  try {
    return await promise;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const GET: APIRoute = async () => {
  const token = process.env.UMAMI_API_KEY;
  const [pageviewsLastMonth, pageviewsTotal, starCount, downloadCount] =
    await Promise.all([
      token ? settle(pageviews(token, Date.now() - 30 * DAY_MS)) : null,
      token ? settle(pageviews(token)) : null,
      settle(stars()),
      settle(downloads()),
    ]);
  return Response.json(
    {
      downloadsLastMonth: downloadCount,
      pageviewsLastMonth,
      pageviewsTotal,
      stars: starCount,
    } satisfies Stats,
    {
      headers: {
        "cache-control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
};

export type { Stats };
