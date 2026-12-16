// Live numbers for the sponsor page: pageviews from Umami (last 30 days and
// all time), GitHub stars, and npm downloads of the published packages in the
// last month. Cached at the edge for an hour.
//
// Pageviews come through the site's public Umami share link, the way its share
// page reads them, so they need no API key (Umami's API is paid). That route is
// Umami's own and undocumented: if it changes, the pageviews report null.
import type { APIRoute } from "astro";

import { LINK, UMAMI_SHARE_ID } from "@/constants";

export const prerender = false;

const DAY_MS = 24 * 60 * 60 * 1000;

/** The npm packages whose downloads count, the ones published today. */
const PACKAGES = ["react", "vue", "svelte"].map(
  (name) => `@heroicons-animated/${name}`
);

const REPO = new URL(LINK.GITHUB).pathname.slice(1);

const UMAMI_API = "https://cloud.umami.is/analytics/us/api";

/** The share link's website and the short-lived token that reads it. */
const share = async () => {
  const response = await fetch(`${UMAMI_API}/share/${UMAMI_SHARE_ID}`);
  if (!response.ok) {
    throw new Error(`Umami share: ${response.status}`);
  }
  return (await response.json()) as { token: string; websiteId: string };
};

/** Pageviews from `since` until now; from the epoch, all of them. */
const pageviews = async (
  { token, websiteId }: Awaited<ReturnType<typeof share>>,
  since = 0
) => {
  const params = new URLSearchParams({
    endAt: String(Date.now()),
    startAt: String(since),
  });
  const response = await fetch(
    `${UMAMI_API}/websites/${websiteId}/stats?${params.toString()}`,
    {
      headers: {
        "x-umami-share-context": "1",
        "x-umami-share-token": token,
      },
    }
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
  const umami = share();
  const [pageviewsLastMonth, pageviewsTotal, starCount, downloadCount] =
    await Promise.all([
      settle(umami.then((site) => pageviews(site, Date.now() - 30 * DAY_MS))),
      settle(umami.then((site) => pageviews(site))),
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
