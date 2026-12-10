// A segmented control, as the inspector's variant, style and animation
// pickers draw it: 32px tall like a Select trigger, the chosen option in the
// primary colour, each option named in a tooltip. Put a group of them under
// one TooltipProvider so moving between options opens each tooltip at once.
import type { ReactNode } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/** The group's track: the height, fill and edge of a Select trigger. */
const TRACK =
  "bg-card shadow-edge dark:bg-input/30 h-8 gap-0.5 rounded-lg p-0.5";
const OPTION =
  "text-muted-foreground hover:text-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary/90 aria-pressed:hover:text-primary-foreground h-7 min-w-0 rounded-md p-0";

/** A segmented control: one option is always chosen, each named in a tooltip. */
const Segmented = <T extends string>({
  label,
  options,
  value,
  onChange,
  render,
  name,
  disabled,
  className,
  optionClassName,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  render: (option: T) => ReactNode;
  /** The tooltip; the option, capitalised, when left out. */
  name?: (option: T) => string;
  disabled?: boolean;
  className?: string;
  optionClassName?: string;
}) => (
  <ToggleGroup
    aria-label={label}
    className={cn(TRACK, className)}
    disabled={disabled}
    onValueChange={(next: T[]) => {
      // Pressing the chosen option again keeps it: one is always chosen.
      const [chosen] = next;
      if (chosen) {
        onChange(chosen);
      }
    }}
    spacing={0}
    value={[value]}
  >
    {options.map((option) => (
      <Tooltip key={option}>
        <TooltipTrigger
          render={
            <ToggleGroupItem
              aria-label={option}
              className={cn(OPTION, optionClassName)}
              value={option}
            />
          }
        >
          {render(option)}
        </TooltipTrigger>
        {/* Moving across options opens each at once, without replaying the fade-in. */}
        <TooltipContent className="data-instant:animate-none">
          {name?.(option) ??
            `${option.charAt(0).toUpperCase()}${option.slice(1)}`}
        </TooltipContent>
      </Tooltip>
    ))}
  </ToggleGroup>
);

export { Segmented };
