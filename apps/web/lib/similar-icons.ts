import type { CatalogIcon } from "@heroicons-animated/catalog";
import { ICONS } from "@heroicons-animated/catalog";

import { SEASON_TAGS } from "@/lib/season-tags";

/** Icons sharing the most keywords with `current`, best match first. */
const getSimilarIcons = (
  current: CatalogIcon,
  limit: number
): CatalogIcon[] => {
  const currentKeywords = new Set(
    current.keywords.filter((keyword) => !SEASON_TAGS.has(keyword))
  );

  return ICONS.filter((icon) => icon.name !== current.name)
    .map((icon) => ({
      icon,
      score: icon.keywords.filter((keyword) => currentKeywords.has(keyword))
        .length,
    }))
    .filter((item) => item.score > 0)
    .toSorted((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.icon);
};

export { getSimilarIcons };
