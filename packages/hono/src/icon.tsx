import type { HeroiconData, HeroiconProps } from "./types";
import { mergeClassNames } from "./utils";

type IconComponentProps = HeroiconProps & { icon: HeroiconData };

/**
 * Renders an animated Heroicon SVG. The icon name and its animation spec are
 * emitted as data attributes so the client-side Motion helper can animate it.
 */
const Icon = ({
  icon,
  color = "currentColor",
  size = 24,
  strokeWidth = 1.5,
  trigger = "hover",
  state = "idle",
  width,
  height,
  class: classes = "",
  className = "",
  children,
  ...rest
}: IconComponentProps) => {
  const w = width ?? size;
  const h = height ?? size;
  const drawing = state === "idle" ? undefined : icon.states?.[state];
  const classNames = mergeClassNames(
    "heroicon",
    `heroicon-${icon.name}`,
    classes,
    className
  );

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={w}
      height={h}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      stroke-width={strokeWidth}
      stroke-linecap="round"
      stroke-linejoin="round"
      data-heroicon={icon.name}
      data-heroicon-animation={JSON.stringify(icon.animation)}
      data-trigger={trigger === "hover" ? undefined : trigger}
      data-state={drawing && state}
      class={classNames || undefined}
      {...rest}
    >
      {drawing ? (
        <g dangerouslySetInnerHTML={{ __html: drawing }} />
      ) : (
        icon.node.map(([Tag, attrs], index) => <Tag key={index} {...attrs} />)
      )}
      {children}
    </svg>
  );
};

export default Icon;
