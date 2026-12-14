import Icon from "./icon.astro";
import type { IconData } from "./types";

export const createIcon = (iconData: IconData) => {
  const Component = (props: Record<string, any>) =>
    Icon({ icon: iconData, ...props });

  Component.displayName = iconData.name;
  Component.iconData = iconData;

  return Component;
};

export default createIcon;
