import { attachAnimations } from "./animate";
import { replaceElement } from "./replace-element";
import type { IconNode, SVGAttributes } from "./types";

export interface CreateIconsOptions {
  icons: Record<string, IconNode>;
  nameAttr?: string;
  attrs?: SVGAttributes;
  root?: Element | Document;
  /** "motion" (default) attaches JS hover animations; "css" relies on the shipped CSS file. */
  mode?: "css" | "motion";
}

/**
 * Replaces all elements with a matching nameAttr with the defined icons and
 * (by default) attaches their hover animations via Motion.
 */
export const createIcons = ({
  icons,
  nameAttr = "data-heroicon",
  attrs = {},
  root = document,
  mode = "motion",
}: CreateIconsOptions): void => {
  if (!Object.keys(icons).length) {
    throw new Error(
      "Please provide an icons object.\nImport it like: \n  import { createIcons, icons } from '@heroicons-animated/core';\n  createIcons({ icons });"
    );
  }

  root.querySelectorAll(`[${nameAttr}]`).forEach((element) => {
    replaceElement(element, { nameAttr, icons, attrs });
  });

  if (mode === "motion") attachAnimations(root);
};
