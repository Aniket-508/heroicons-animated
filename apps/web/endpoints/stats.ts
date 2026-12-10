// Live numbers for the sponsor page: pageviews from Vercel Web Analytics (last
// 30 days and since it was enabled), GitHub stars, and npm downloads of the
// published packages in the last month. Cached at the edge for an hour.
// Pageviews need VERCEL_ANALYTICS_TOKEN, a Vercel access token with read
// access to the project.
import type { APIRoute } from "astro";

import { LINK, VERCEL_PROJECT } from "@/constants";

export const prerender = false;

const DAY_MS = 24 * 60 * 60 * 1000;

/** The npm packages whose downloads count, the ones published today. */
const PACKAGES = ["react", "vue", "svelte"].map(
  (name) => `@heroicons-animated/${name}`
);

const REPO = new URL(LINK.GITHUB).pathname.slice(1);

/** Pageviews in a window, or since Web Analytics was enabled without `since`. */
const pageviews = async (token: string, since?: number) => {
  const params = new URLSearchParams({
    projectId: VERCEL_PROJECT.ID,
    teamId: VERCEL_PROJECT.TEAM_ID,
  });
  if (since !== undefined) {
    params.set("since", String(since));
    params.set("until", String(Date.now()));
  }
  const response = await fetch(
    `https://api.vercel.com/v1/query/web-analytics/visits/count?${params.toString()}`,
    {
      headers: { authorization: `Bearer ${token}` },
    }
  );
  if (!response.ok) {
    throw new Error(`Vercel Web Analytics: ${response.status}`);
  }
  const { data } = (await response.json()) as { data: { pageviews: number } };
  return data.pageviews;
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
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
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
