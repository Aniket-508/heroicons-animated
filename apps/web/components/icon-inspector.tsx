import {
  CATEGORIES,
  ICON_STYLES,
  STATE_ICONS,
} from "@heroicons-animated/catalog";
import type {
  CatalogIcon,
  IconState as IconStateName,
  IconStyle,
} from "@heroicons-animated/catalog";
import {
  ArrowDownTrayIcon,
  ArrowPathIcon,
  ClipboardDocumentIcon,
  InformationCircleIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { toast } from "sonner";

import { AnimatedIcon } from "@/components/animated-icon";
import { CliBlock } from "@/components/cli-block";
import { IconStatePicker } from "@/components/icon-state-picker";
import { OpenInV0Action } from "@/components/open-in-v0";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconGuide } from "@/components/ui/icon-guide";
import { IconState } from "@/components/ui/icon-state";
import type { IconStatus } from "@/components/ui/icon-state";
import { IconSwap, IconSwapItem } from "@/components/ui/icon-swap";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { FORMATS, strokeAttribute } from "@/lib/formats";
import type { FormatId } from "@/lib/formats";
import { kebabToPascalCase } from "@/lib/kebab-to-pascal";
import { getSimilarIcons } from "@/lib/similar-icons";
import { cn } from "@/lib/utils";
import type { AnimatedIconHandle } from "@/types/icon";

export interface InspectorSettings {
  format: FormatId;
  size: number;
  color: string;
  useCurrentColor: boolean;
  strokeWidth: number;
  scaleStroke: boolean;
  copyOnClick: boolean;
}

const FORMAT_ITEMS = [
  ...FORMATS.map((format) => ({ value: format.id, label: format.label })),
  { value: "png", label: "PNG · Pro" },
];
const SIZE_ITEMS = [16, 20, 24, 32, 40, 48].map((size) => ({
  value: size,
  label: `${size}px`,
}));
const STROKE_ITEMS = [1, 1.25, 1.5, 1.75, 2, 2.5].map((stroke) => ({
  value: stroke,
  label: `${stroke}px`,
}));

// A glyph per style for the style picker.
const STYLE_SWATCH: Record<IconStyle, string> = {
  outline: "border-[1.5px] border-current",
  solid: "bg-current",
  duotone: "border-[1.5px] border-current bg-current/30",
  tonal:
    "bg-[linear-gradient(90deg,currentColor_50%,color-mix(in_oklab,currentColor_45%,transparent)_50%)]",
  glass:
    "bg-[linear-gradient(135deg,color-mix(in_oklab,currentColor_80%,transparent),color-mix(in_oklab,currentColor_25%,transparent))]",
};

const STYLE_NOTE: Record<IconStyle, string> = {
  outline: "Outline",
  solid: "Solid · animating soon",
  duotone: "Duotone · Pro",
  tonal: "Tonal · Pro",
  glass: "Glass · Pro",
};

const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category.label])
);

const Field = ({
  label,
  htmlFor,
  children,
}: {
  label: ReactNode;
  htmlFor?: string;
  children: ReactNode;
}) => (
  <div className="flex min-h-8 items-center justify-between gap-3">
    <Label className="text-muted-foreground font-normal" htmlFor={htmlFor}>
      {label}
    </Label>
    {children}
  </div>
);

const SwitchField = ({
  label,
  checked,
  onChange,
}: {
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) => {
  const id = useId();

  return (
    <Field htmlFor={id} label={label}>
      <Switch checked={checked} id={id} onCheckedChange={onChange} />
    </Field>
  );
};

interface ActionState {
  status: IconStatus;
  handleClick: () => Promise<void>;
}

/** Runs an async action with copy-button feedback. */
const useAction = (action: () => Promise<void>): ActionState => {
  const [status, setStatus] = useState<IconStatus>("idle");

  const handleClick = async () => {
    if (status !== "idle") {
      return;
    }
    setStatus("loading");
    try {
      await action();
      setStatus("done");
    } catch {
      toast.error("Couldn't copy. Check the clipboard permission.");
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 2000);
  };

  return { status, handleClick };
};

const PLAY_MS = 1200;

/** The large icon, played once on arrival, on hover and on each `replay`. */
const PreviewIcon = ({
  name,
  style,
  replay,
  state,
}: {
  name: string;
  style: CSSProperties;
  replay: number;
  /** For an icon with states; other than idle, the icon plays its state only. */
  state?: IconStateName;
}) => {
  const ref = useRef<AnimatedIconHandle>(null);
  const stopTimer = useRef<number>(undefined);

  const play = useCallback(() => {
    clearTimeout(stopTimer.current);
    ref.current?.startAnimation();
    stopTimer.current = window.setTimeout(
      () => ref.current?.stopAnimation(),
      PLAY_MS
    );
  }, []);

  // On arrival (replay 0) unless motion is reduced; always when asked again.
  useEffect(() => {
    if (
      replay === 0 &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    play();
    return () => clearTimeout(stopTimer.current);
  }, [replay, play]);

  return (
    <AnimatedIcon
      className="text-foreground absolute inset-0 [&_svg]:size-full [&_svg]:[stroke-width:var(--ha-stroke)]"
      name={name}
      ref={ref}
      state={state}
      style={style}
    />
  );
};

/** Plays the preview again; the preview itself doesn't play on hover. */
const ReplayButton = ({
  onClick,
  disabled = false,
}: {
  onClick: () => void;
  disabled?: boolean;
}) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <Button
          aria-label="Replay animation"
          className="absolute right-3 bottom-3"
          disabled={disabled}
          onClick={onClick}
          size="icon"
          variant="outline"
        />
      }
    >
      <ArrowPathIcon aria-hidden="true" />
    </TooltipTrigger>
    <TooltipContent>Replay</TooltipContent>
  </Tooltip>
);

/** The large preview: a new icon swaps in for the last. */
const Preview = ({
  name,
  style,
  state,
}: {
  name: string;
  style: CSSProperties;
  state: IconStateName | undefined;
}) => {
  const [replay, setReplay] = useState(0);

  return (
    <div className="bg-muted relative flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-2xl">
      {/* The keyline grid edge to edge, still while icons swap in over it;
          each icon draws at the same full square, so its geometry sits on
          the keylines. The size setting is for the grid and what's copied,
          not this preview. */}
      <IconGuide />
      <IconSwap>
        <IconSwapItem className="relative aspect-square h-full" key={name}>
          <PreviewIcon
            name={name}
            replay={replay}
            state={state}
            style={style}
          />
        </IconSwapItem>
      </IconSwap>
      <ReplayButton
        disabled={state !== undefined && state !== "idle"}
        onClick={() => setReplay((count) => count + 1)}
      />
    </div>
  );
};

/**
 * The state an icon is previewed in, idle again for each newly shown icon;
 * undefined for an icon without states.
 */
const useIconPreviewState = (
  name: string,
  hasStates: boolean = STATE_ICONS.has(name)
) => {
  const [picked, setPicked] = useState<{ name: string; state: IconStateName }>({
    name,
    state: "idle",
  });
  const state = picked.name === name ? picked.state : "idle";
  return [
    hasStates ? state : undefined,
    (next: IconStateName) => setPicked({ name, state: next }),
  ] as const;
};

type InspectorProps = {
  icon: CatalogIcon;
  settings: InspectorSettings;
  onSettingsChange: (settings: Partial<InspectorSettings>) => void;
  onSelect: (name: string) => void;
  onCopy: (name: string, state?: IconStateName) => Promise<void>;
  onDownload: (name: string, state?: IconStateName) => Promise<void>;
};

const IconInspector = ({
  icon,
  settings,
  onSettingsChange,
  onSelect,
  onCopy,
  onDownload,
}: InspectorProps) => {
  const format = FORMATS.find((item) => item.id === settings.format);
  const similar = getSimilarIcons(icon, 6);
  const [state, setState] = useIconPreviewState(icon.name);
  const copy = useAction(() => onCopy(icon.name, state));
  const download = useAction(() => onDownload(icon.name, state));
  const colorInput = useRef<HTMLInputElement>(null);
  const previewStyle = {
    color: settings.useCurrentColor ? undefined : settings.color,
    "--ha-stroke": strokeAttribute(settings),
  } as CSSProperties;

  return (
    <TooltipProvider>
      <div className="flex h-full flex-col gap-5">
        <nav
          aria-label="Breadcrumb"
          className="text-muted-foreground flex min-w-0 shrink-0 items-center gap-1.5 font-mono text-xs whitespace-nowrap"
        >
          <a className="hover:text-primary shrink-0" href="/icons">
            icons
          </a>
          <span aria-hidden="true">›</span>
          <span className="shrink-0">{CATEGORY_LABEL[icon.category]}</span>
          <span aria-hidden="true">›</span>
          <span className="text-foreground truncate">{icon.name}</span>
        </nav>

        <Preview name={icon.name} state={state} style={previewStyle} />
        {state && (
          <IconStatePicker name={icon.name} onChange={setState} value={state} />
        )}

        <div className="shrink-0">
          {/* The icon's own page, from the library. */}
          <h2 className="font-sans text-xl">
            <a
              className="hover:text-primary underline-offset-4 hover:underline"
              href={`/icons/${icon.name}`}
            >
              {kebabToPascalCase(icon.name)}
            </a>
          </h2>
          <p className="text-muted-foreground mt-0.5 font-mono text-xs">
            Animated {icon.name.replaceAll("-", " ")} icon
          </p>
        </div>

        {/* Only below the preview scrolls; the fade hints at more. */}
        <div className="scroll-fade-y no-scrollbar flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto">
          <div className="flex flex-col gap-2.5">
            <Field label="Color">
              <Button
                aria-label="Icon color"
                className="font-mono text-xs"
                disabled={settings.useCurrentColor}
                onClick={() => colorInput.current?.click()}
                variant="outline"
              >
                <span
                  className="size-3.5 rounded-full border"
                  style={{
                    background: settings.useCurrentColor
                      ? "currentColor"
                      : settings.color,
                  }}
                />
                {settings.useCurrentColor
                  ? "currentColor"
                  : settings.color.slice(1).toUpperCase()}
              </Button>
              <input
                aria-hidden="true"
                className="sr-only"
                onChange={(event) =>
                  onSettingsChange({ color: event.target.value })
                }
                ref={colorInput}
                tabIndex={-1}
                type="color"
                value={settings.color}
              />
            </Field>

            <Field label="Style">
              <ToggleGroup aria-label="Style" spacing={1} value={["outline"]}>
                {ICON_STYLES.map((style) => (
                  <Tooltip key={style}>
                    <TooltipTrigger
                      render={
                        <ToggleGroupItem
                          aria-label={STYLE_NOTE[style]}
                          className="data-pressed:bg-primary data-pressed:text-primary-foreground relative size-8 min-w-0 rounded-full p-0"
                          disabled={style !== "outline"}
                          value={style}
                        />
                      }
                    >
                      <span
                        className={cn(
                          "size-3.5 rounded-full",
                          STYLE_SWATCH[style]
                        )}
                      />
                      {style !== "outline" && style !== "solid" && (
                        <LockClosedIcon
                          aria-hidden="true"
                          className="text-primary absolute -right-0.5 -bottom-0.5 size-3!"
                        />
                      )}
                    </TooltipTrigger>
                    <TooltipContent>{STYLE_NOTE[style]}</TooltipContent>
                  </Tooltip>
                ))}
              </ToggleGroup>
            </Field>

            <Field label="Format">
              <Select
                items={FORMAT_ITEMS}
                onValueChange={(value) =>
                  value && onSettingsChange({ format: value as FormatId })
                }
                value={settings.format}
              >
                <SelectTrigger aria-label="Format" className="min-w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FORMAT_ITEMS.map((item) => (
                    <SelectItem
                      disabled={item.value === "png"}
                      key={item.value}
                      value={item.value}
                    >
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field label="Size">
              <Select
                items={SIZE_ITEMS}
                onValueChange={(value) =>
                  value !== null && onSettingsChange({ size: Number(value) })
                }
                value={settings.size}
              >
                <SelectTrigger aria-label="Size" className="min-w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SIZE_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field label="Stroke width">
              <Select
                items={STROKE_ITEMS}
                onValueChange={(value) =>
                  value !== null &&
                  onSettingsChange({ strokeWidth: Number(value) })
                }
                value={settings.strokeWidth}
              >
                <SelectTrigger aria-label="Stroke width" className="min-w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STROKE_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <SwitchField
              checked={settings.scaleStroke}
              label="Scale stroke with size"
              onChange={(scaleStroke) => onSettingsChange({ scaleStroke })}
            />
            <SwitchField
              checked={settings.useCurrentColor}
              label={
                <span>
                  Use{" "}
                  <code className="bg-muted rounded-sm px-1 font-mono text-xs">
                    currentColor
                  </code>
                </span>
              }
              onChange={(useCurrentColor) =>
                onSettingsChange({ useCurrentColor })
              }
            />
            <SwitchField
              checked={settings.copyOnClick}
              label="Copy on click"
              onChange={(copyOnClick) => onSettingsChange({ copyOnClick })}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Button className="w-full" onClick={copy.handleClick} size="lg">
              <IconState status={copy.status}>
                <ClipboardDocumentIcon aria-hidden="true" />
              </IconState>
              Copy {format?.label}
            </Button>
            <div className="flex gap-2">
              <Button
                className="flex-1"
                disabled={!format?.download}
                onClick={download.handleClick}
                size="lg"
                variant="secondary"
              >
                <IconState status={download.status}>
                  <ArrowDownTrayIcon aria-hidden="true" />
                </IconState>
                {format?.download
                  ? `Download .${format.download}`
                  : "Copy only"}
              </Button>
              <OpenInV0Action name={icon.name} />
            </div>
            <p className="text-muted-foreground flex items-start gap-1.5 font-mono text-xs">
              <InformationCircleIcon
                aria-hidden="true"
                className="mt-px size-3.5 shrink-0"
              />
              {format?.hint}
            </p>
          </div>

          <CliBlock name={icon.name} />

          <Separator />

          <div>
            <h3 className="mb-2 font-sans text-sm">Keywords</h3>
            <div className="flex flex-wrap gap-1.5">
              {icon.keywords.map((keyword) => (
                <Badge className="font-mono" key={keyword} variant="secondary">
                  {keyword}
                </Badge>
              ))}
            </div>
          </div>

          {similar.length > 0 && (
            <div>
              <h3 className="mb-2 font-sans text-sm">Similar icons</h3>
              <div className="grid grid-cols-3 gap-1.5">
                {similar.map((item) => (
                  <Button
                    className="aspect-square h-auto w-full min-w-0 flex-col gap-1.5 rounded-2xl px-1 [&_svg:not([class*='size-'])]:size-6"
                    key={item.name}
                    onClick={() => onSelect(item.name)}
                    variant="secondary"
                  >
                    <AnimatedIcon
                      className="flex items-center justify-center"
                      name={item.name}
                    />
                    <span className="text-muted-foreground text-2xs w-full truncate text-center font-mono font-normal">
                      {item.name}
                    </span>
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
};

export { IconInspector, PreviewIcon, ReplayButton, useIconPreviewState };
