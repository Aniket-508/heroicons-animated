/**
 * Every icon as parts and motion, for the packages that work out each frame
 * themselves: Rust and Go. The icon's own animation takes the form its states
 * have, so those packages play both the same way.
 */
import type { IconData, Node, SimpleAnimation } from "./gen";
import { stateDrawings } from "./states";
import type {
  DrawnState,
  StateDrawing,
  StateMotion,
  StatePart,
} from "./states";

export interface DrawnPart extends StatePart {
  /** Filled rather than stroked. */
  filled?: boolean;
}

export interface Drawing extends Omit<StateDrawing, "parts"> {
  parts: DrawnPart[];
}

export interface DrawnIcon {
  icon: IconData;
  idle: Drawing;
  states?: Record<DrawnState, Drawing>;
}

const drawnPart = (icon: string, [tag, attrs]: Node): DrawnPart => {
  const filled = attrs.fill === "currentColor" && { filled: true };
  switch (tag) {
    case "path": {
      return { d: attrs.d, ...filled };
    }
    case "line": {
      return { d: `M${attrs.x1} ${attrs.y1}L${attrs.x2} ${attrs.y2}` };
    }
    case "circle": {
      const [cx, cy, r] = [attrs.cx, attrs.cy, attrs.r].map(Number);
      return {
        d: `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`,
        ...filled,
      };
    }
    default: {
      throw new Error(`${icon}: no way to draw <${tag}>`);
    }
  }
};

const motionOf = (
  icon: string,
  { duration, keyframes, prop }: SimpleAnimation
): StateMotion => {
  switch (prop) {
    case "rotate": {
      return { duration, rotate: keyframes };
    }
    case "scale": {
      return { duration, scaleX: keyframes, scaleY: keyframes };
    }
    case "x":
    case "translateX": {
      return { duration, x: keyframes };
    }
    case "y":
    case "translateY": {
      return { duration, y: keyframes };
    }
    // Whole icons fade in where the web draws their lines.
    case "opacity":
    case "pathLength": {
      return { duration, opacity: keyframes };
    }
    default: {
      throw new Error(`${icon}: no way to animate ${prop}`);
    }
  }
};

export const drawnIcons = (icons: IconData[]): DrawnIcon[] =>
  icons.map((icon) => ({
    icon,
    idle: {
      motion: motionOf(icon.name, icon.animation),
      parts: icon.node.map((node) => drawnPart(icon.name, node)),
    },
    states: stateDrawings(icon),
  }));
