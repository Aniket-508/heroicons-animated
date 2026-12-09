import { generateRegistryRssFeed } from "@wandry/analytics-sdk";
import type { RegistryItem, UrlResolverByItem } from "@wandry/analytics-sdk";
import type { APIRoute } from "astro";

import { SITE } from "@/constants";

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const rssXml = await generateRegistryRssFeed({
    baseUrl: url.origin,
    componentsUrl: ((item: RegistryItem) =>
      `/icons/${item.name.toLowerCase()}`) as UrlResolverByItem,
    excludeItemTypes: [
      "registry:style",
      "registry:block",
      "registry:page",
      "registry:hook",
      "registry:lib",
    ],
    rss: {
      title: `@${SITE.NAME}`,
      description: `Subscribe to @${SITE.NAME} updates`,
      link: SITE.URL,
      pubDateStrategy: "githubLastEdit",
    },
    github: {
      owner: SITE.AUTHOR.GITHUB,
      repo: SITE.NAME,
      token: process.env.GITHUB_TOKEN,
    },
  });

  if (!rssXml) {
    return new Response("RSS feed not available", {
      status: 404,
      headers: { "Content-Type": "text/plain" },
    });
  }

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
};
