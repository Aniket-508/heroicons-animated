import Icon from "./icon";
import type { Heroicon, HeroiconData, HeroiconProps } from "./types";
import { mergeClassNames } from "./utils";

const toPascalCase = (name: string): string =>
  name
    .split("-")
    .map((part) => (part.length ? part[0].toUpperCase() + part.slice(1) : part))
    .join("");

/**
 * Creates a Heroicon component from icon data.
 */
const createHeroicon = (icon: HeroiconData): Heroicon => {
  const Component: Heroicon = ({
    class: classes = "",
    className = "",
    children,
    ...props
  }: HeroiconProps) => (
    <Icon {...props} icon={icon} class={mergeClassNames(classes, className)}>
      {children}
    </Icon>
  );

  if (icon.name) {
    Component.displayName = toPascalCase(icon.name);
  }

  return Component;
};

export default createHeroicon;
