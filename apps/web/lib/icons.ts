import { ICONS } from "@heroicons-animated/catalog";
import * as Icons from "@heroicons-animated/react";
import type { ComponentType } from "react";

import type { AnimatedIconProps } from "@/types/icon";

import { reactComponentName } from "./kebab-to-pascal";

const IconsRecord = Icons as Record<string, ComponentType<AnimatedIconProps>>;

export const ICON_MAP = new Map(
  ICONS.map((icon) => [icon.name, IconsRecord[reactComponentName(icon.name)]])
);
