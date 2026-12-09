import * as Outline from "@heroicons/react/24/outline";
import * as Solid from "@heroicons/react/24/solid";
import type { ComponentType, SVGProps } from "react";

import { reactComponentName } from "@/lib/kebab-to-pascal";

type Drawing = ComponentType<SVGProps<SVGSVGElement>>;

const DRAWINGS: Record<"outline" | "solid", Record<string, Drawing>> = {
  outline: Outline as unknown as Record<string, Drawing>,
  solid: Solid as unknown as Record<string, Drawing>,
};

/** A static Heroicons drawing of `name`, outline or solid. */
const StyleGlyph = ({
  name,
  variant,
  className,
}: {
  name: string;
  variant: "outline" | "solid";
  className?: string;
}) => {
  const Drawing = DRAWINGS[variant][reactComponentName(name)];
  return Drawing ? <Drawing aria-hidden="true" className={className} /> : null;
};

export { StyleGlyph };
