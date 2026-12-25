// "In use": one product screen with the icons at work, and a switch between
// still and moving, so the difference is seen rather than described.
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { StyleGlyph } from "@/components/home/glyph";
import { HoverIcon } from "@/components/home/hover-icon";
import { SectionHeading } from "@/components/home/section-heading";
import { Raised } from "@/components/ui/raised";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const STEP_MS = 1100;

/** The order the screen plays in, as someone using it would touch things. */
const TOUR = [
  "inbox",
  "bell",
  "chart-bar",
  "rocket-launch",
  "arrow-down-tray",
  "musical-note",
  "credit-card",
  "paper-airplane",
] as const;
type Stop = (typeof TOUR)[number];

const NAV = [
  { label: "Home", name: "home" },
  { label: "Inbox", name: "inbox" },
  { label: "Reports", name: "chart-bar" },
  { label: "Documents", name: "folder" },
  { label: "Team", name: "users" },
  { label: "Settings", name: "cog-6-tooth" },
];

const STATS = [
  { label: "Deploys", name: "rocket-launch", value: "128" },
  { label: "Revenue", name: "banknotes", value: "$24.8k" },
  { label: "Alerts", name: "shield-check", value: "0" },
];

const BARS = [38, 52, 44, 66, 58, 80, 72, 91, 64, 78, 88, 100];

const Panel = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={cn("bg-card shadow-edge rounded-xl p-4", className)}>
    {children}
  </div>
);

const ProductScreen = ({ moving }: { moving: boolean }) => {
  // Null until the first tick, which reduced motion never starts.
  const [step, setStep] = useState<number | null>(null);
  const active: Stop | undefined =
    moving && step !== null ? TOUR[step % TOUR.length] : undefined;

  useEffect(() => {
    if (
      !moving ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(
      () => setStep((current) => (current ?? -1) + 1),
      STEP_MS
    );
    return () => window.clearInterval(timer);
  }, [moving]);

  const icon = (name: string, className: string) =>
    moving ? (
      <HoverIcon className={className} name={name} playing={active === name} />
    ) : (
      <StyleGlyph className={className} name={name} variant="outline" />
    );
  const lit = (name: string) => active === name;

  return (
    <div className="flex min-h-[480px] text-sm">
      <div className="hidden w-52 shrink-0 flex-col gap-0.5 border-r p-3 md:flex">
        <span className="mb-3 flex h-8 items-center gap-2 px-2 font-medium">
          <span className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            {icon("bolt", "size-3.5")}
          </span>
          Northwind
        </span>
        {NAV.map(({ label, name }) => (
          <span
            className={cn(
              "flex h-9 items-center gap-2.5 rounded-lg px-2.5 transition-colors",
              lit(name) ? "bg-primary/10 text-primary" : "text-muted-foreground"
            )}
            key={name}
          >
            {icon(name, "size-[18px]")}
            {label}
            {name === "inbox" && (
              <span className="bg-primary text-primary-foreground text-2xs ml-auto rounded-full px-1.5 font-mono">
                3
              </span>
            )}
          </span>
        ))}
      </div>
      <div className="bg-muted/40 flex min-w-0 flex-1 flex-col gap-3 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <span className="font-sans text-lg font-semibold">Overview</span>
          <div className="flex items-center gap-2">
            {["magnifying-glass", "bell"].map((name) => (
              <span
                className={cn(
                  "bg-card shadow-edge flex size-9 items-center justify-center rounded-lg transition-colors",
                  lit(name) && "text-primary"
                )}
                key={name}
              >
                {icon(name, "size-[18px]")}
              </span>
            ))}
            <span
              className={cn(
                "bg-foreground text-background flex h-9 items-center gap-2 rounded-lg px-3 font-medium"
              )}
            >
              {icon("arrow-down-tray", "size-4")}
              Export
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {STATS.map(({ label, name, value }) => (
            <Panel className="p-3 sm:p-4" key={name}>
              <span
                className={cn(
                  "flex size-9 items-center justify-center rounded-lg transition-colors",
                  lit(name) ? "bg-primary text-primary-foreground" : "bg-muted"
                )}
              >
                {icon(name, "size-5")}
              </span>
              <p className="mt-3 font-mono text-lg tabular-nums sm:text-xl">
                {value}
              </p>
              <p className="text-muted-foreground text-xs">{label}</p>
            </Panel>
          ))}
        </div>
        <div className="grid flex-1 gap-3 lg:grid-cols-[1.4fr_1fr]">
          <Panel className="flex flex-col">
            <p className="font-medium">Activity</p>
            <div className="mt-4 flex min-h-32 flex-1 items-end gap-1.5">
              {BARS.map((height, index) => (
                <span
                  className={cn(
                    "flex-1 rounded-t-sm",
                    index === BARS.length - 1 ? "bg-primary" : "bg-primary/20"
                  )}
                  key={height}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </Panel>
          <div className="flex flex-col gap-3">
            <Panel>
              <div className="flex items-center gap-3">
                <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-lg">
                  {icon("musical-note", "size-5")}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium">Late Night Drive</p>
                  <p className="text-muted-foreground truncate text-xs">
                    The Midnight Hours
                  </p>
                </div>
              </div>
              <div className="bg-muted mt-3 h-1 rounded-full">
                <div className="bg-primary h-full w-2/5 rounded-full" />
              </div>
            </Panel>
            <Panel className="flex flex-1 flex-col justify-between gap-3">
              <div className="flex items-center gap-2">
                {icon("credit-card", "size-5")}
                <span className="font-mono">•••• 4242</span>
                <span className="ml-auto font-mono">$48.00</span>
              </div>
              <span className="bg-primary text-primary-foreground flex h-9 items-center justify-center gap-2 rounded-lg font-medium">
                {icon("paper-airplane", "size-4")}
                Send invoice
              </span>
            </Panel>
          </div>
        </div>
      </div>
    </div>
  );
};

const InUse = () => {
  const [mode, setMode] = useState("moving");
  return (
    <section className="view-container py-20">
      <SectionHeading muted="Different feeling." title="Same interface.">
        A bell that rings gets noticed. A plane that takes off says it was sent.
        Switch the motion off and see what goes missing.
      </SectionHeading>
      <Raised
        caption={
          <span className="font-sans">
            Hover any icon on the screen to play it.
          </span>
        }
        panelClassName="overflow-hidden"
      >
        <div className="flex h-14 items-center justify-between border-b px-4">
          <span aria-hidden="true" className="flex gap-1.5">
            {["close", "minimise", "zoom"].map((control) => (
              <span
                className="bg-secondary size-2.5 rounded-full"
                key={control}
              />
            ))}
          </span>
          <Tabs onValueChange={setMode} value={mode}>
            <TabsList aria-label="Icon motion">
              <TabsTrigger className="px-3" value="still">
                Still
              </TabsTrigger>
              <TabsTrigger className="px-3" value="moving">
                Moving
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <ProductScreen moving={mode === "moving"} />
      </Raised>
    </section>
  );
};

export { InUse };
