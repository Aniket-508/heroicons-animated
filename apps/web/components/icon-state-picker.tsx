import { ICON_STATES } from "@heroicons-animated/catalog";
import type { IconState } from "@heroicons-animated/catalog";
import type { ReactNode } from "react";

import { AnimatedIcon } from "@/components/animated-icon";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

/** An icon's states, each shown by the icon itself. */
const IconStatePicker = ({
  name,
  value,
  onChange,
  drawings,
  note,
  className,
}: {
  name: string;
  value: IconState;
  onChange: (value: IconState) => void;
  /** The states as SVG, for an icon the free component doesn't draw. */
  drawings?: Record<IconState, string>;
  /** One line under the states; how to set the picked one without. */
  note?: ReactNode;
  className?: string;
}) => (
  <div className={cn("flex shrink-0 flex-col gap-2", className)}>
    <ToggleGroup
      aria-label="State"
      className="grid w-full grid-cols-5"
      onValueChange={([next]) => next && onChange(next as IconState)}
      spacing={1}
      value={[value]}
    >
      {ICON_STATES.map((state) => (
        <ToggleGroupItem
          className="h-auto min-w-0 flex-col gap-1.5 rounded-xl px-1 py-2.5 capitalize"
          key={state}
          value={state}
        >
          {drawings ? (
            <span
              aria-hidden="true"
              className="pointer-events-none flex size-5 [&_svg]:size-full"
              // oxlint-disable-next-line react/no-danger -- SVG shipped with the project
              dangerouslySetInnerHTML={{ __html: drawings[state] }}
            />
          ) : (
            <AnimatedIcon
              aria-hidden="true"
              className="pointer-events-none"
              name={name}
              size={20}
              state={state}
            />
          )}
          <span className="text-xs font-normal">{state}</span>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
    <p className="text-muted-foreground text-center text-xs">
      {note ?? (
        <>
          <a
            className="underline underline-offset-4"
            href="/docs/guides/states"
          >
            In code
          </a>
          , set <code className="font-mono">state=&quot;{value}&quot;</code>
        </>
      )}
    </p>
  </div>
);

export { IconStatePicker };
