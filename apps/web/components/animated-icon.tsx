import { createElement } from "react";

import { ICON_MAP } from "@/lib/icons";
import type { AnimatedIconProps } from "@/types/icon";

interface Props extends AnimatedIconProps {
  name: string;
}

/** The animated icon called `name`; nothing for a name outside the catalog. */
const AnimatedIcon = ({ name, ...props }: Props) => {
  const Icon = ICON_MAP.get(name);
  return Icon ? createElement(Icon, props) : null;
};

export { AnimatedIcon };
