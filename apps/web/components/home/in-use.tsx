// "In use": small interface mock-ups where the icons do their job: a sidebar,
// a notification, a tab bar, buttons and a player. Every icon animates on
// hover, as it would in a real product.
import type { ReactNode } from "react";

import { HoverIcon } from "@/components/home/hover-icon";
import { CardDescription, CardTitle } from "@/components/ui/card";
import { Raised } from "@/components/ui/raised";
import { cn } from "@/lib/utils";

const Mockup = ({
  title,
  body,
  children,
  className,
}: {
  title: string;
  body: string;
  children: ReactNode;
  className?: string;
}) => (
  <Raised
    caption={
      <div>
        <CardTitle className="font-normal">
          <h3>{title}</h3>
        </CardTitle>
        <CardDescription className="mt-1.5 text-sm/relaxed">
          {body}
        </CardDescription>
      </div>
    }
    captionClassName="text-foreground block px-5 pt-4 pb-3.5 font-sans text-sm"
    className={className}
    panelClassName="overflow-hidden"
  >
    <div className="bg-muted/40 flex min-h-[220px] flex-1 items-center justify-center p-6">
      {children}
    </div>
  </Raised>
);

const NAV = [
  { label: "Home", name: "home" },
  { label: "Inbox", name: "inbox" },
  { label: "Reports", name: "chart-bar" },
  { label: "Documents", name: "folder" },
  { label: "Settings", name: "cog-6-tooth" },
];

const Sidebar = () => (
  <nav
    aria-label="Example sidebar"
    className="bg-card shadow-raised flex w-52 flex-col gap-0.5 rounded-xl p-2"
  >
    {NAV.map(({ label, name }, index) => (
      <div
        className={cn(
          "flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-[13px]",
          index === 1 ? "bg-muted text-foreground" : "text-muted-foreground"
        )}
        key={name}
      >
        <HoverIcon className="size-4" name={name} />
        {label}
        {index === 1 && (
          <span className="bg-primary text-primary-foreground ml-auto rounded-full px-1.5 text-[10px]">
            3
          </span>
        )}
      </div>
    ))}
  </nav>
);

const Notification = () => (
  <div className="bg-card shadow-floating flex w-72 items-start gap-3 rounded-xl p-3.5">
    <span className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg">
      <HoverIcon className="size-5" name="bell" playing />
    </span>
    <div className="min-w-0 flex-1 text-[13px]">
      <p className="font-medium">Maya commented</p>
      <p className="text-muted-foreground mt-0.5 truncate">
        “Love the new onboarding flow.”
      </p>
    </div>
    <span className="text-muted-foreground text-[11px]">now</span>
  </div>
);

const TABS = [
  { label: "Home", name: "home" },
  { label: "Search", name: "magnifying-glass" },
  { label: "Saved", name: "heart" },
  { label: "Profile", name: "user" },
];

const TabBar = () => (
  <div className="bg-card shadow-raised flex w-64 justify-around rounded-2xl px-2 py-2.5">
    {TABS.map(({ label, name }, index) => (
      <div
        className={cn(
          "flex flex-col items-center gap-1 text-[10px]",
          index === 0 ? "text-primary" : "text-muted-foreground"
        )}
        key={name}
      >
        <HoverIcon className="size-6" name={name} />
        {label}
      </div>
    ))}
  </div>
);

const Buttons = () => (
  <div className="flex flex-wrap items-center justify-center gap-2">
    {[
      { label: "Send", name: "paper-airplane", primary: true },
      { label: "Download", name: "arrow-down-tray", primary: false },
      { label: "Share", name: "share", primary: false },
      { label: "Delete", name: "trash", primary: false },
    ].map(({ label, name, primary }) => (
      <span
        className={cn(
          "flex h-9 items-center gap-2 rounded-lg px-3.5 text-[13px] font-medium",
          primary ? "bg-primary text-primary-foreground" : "bg-card shadow-edge"
        )}
        key={name}
      >
        <HoverIcon className="size-4" name={name} />
        {label}
      </span>
    ))}
  </div>
);

const Player = () => (
  <div className="bg-card shadow-raised flex w-72 flex-col gap-3 rounded-xl p-4">
    <div className="flex items-center gap-3">
      <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-lg">
        <HoverIcon className="size-5" name="musical-note" />
      </span>
      <div className="text-[13px]">
        <p className="font-medium">Late Night Drive</p>
        <p className="text-muted-foreground">The Midnight Hours</p>
      </div>
    </div>
    <div className="bg-muted h-1 rounded-full">
      <div className="bg-primary h-full w-2/5 rounded-full" />
    </div>
    <div className="flex items-center justify-center gap-5">
      <HoverIcon className="text-muted-foreground size-5" name="backward" />
      <span className="bg-foreground text-background flex size-9 items-center justify-center rounded-full">
        <HoverIcon className="size-4" name="pause" />
      </span>
      <HoverIcon className="text-muted-foreground size-5" name="forward" />
    </div>
  </div>
);

const Checkout = () => (
  <div className="bg-card shadow-raised flex w-64 flex-col gap-2.5 rounded-xl p-4 text-[13px]">
    <div className="flex items-center gap-2">
      <HoverIcon className="size-4" name="shopping-cart" />
      <span className="font-medium">Your cart</span>
      <span className="text-muted-foreground ml-auto">2 items</span>
    </div>
    <div className="text-muted-foreground flex items-center gap-2">
      <HoverIcon className="size-4" name="credit-card" />
      •••• 4242
    </div>
    <span className="bg-primary text-primary-foreground flex h-9 items-center justify-center gap-2 rounded-lg font-medium">
      <HoverIcon className="size-4" name="check-circle" />
      Pay $48.00
    </span>
  </div>
);

const InUse = () => (
  <section className="view-container py-24">
    <div className="mb-12 max-w-[560px]">
      <p className="text-primary font-mono text-xs tracking-wider uppercase">
        In use
      </p>
      <h2 className="mt-3 font-sans text-[32px] leading-tight font-semibold tracking-[-0.035em] sm:text-[40px]">
        Right at home{" "}
        <span className="text-neutral-400 dark:text-neutral-500">
          in your product.
        </span>
      </h2>
      <p className="text-muted-foreground mt-3 font-sans">
        Hover the mock-ups: every icon moves the way it would in your app.
      </p>
    </div>
    <div className="grid gap-3 md:grid-cols-3">
      <Mockup
        body="Nav icons that answer the pointer."
        title="Sidebars"
        className="md:row-span-2"
      >
        <Sidebar />
      </Mockup>
      <Mockup
        body="A bell that rings when something happens."
        title="Notifications"
        className="md:col-span-2"
      >
        <Notification />
      </Mockup>
      <Mockup body="Tabs that feel tapped." title="Tab bars">
        <TabBar />
      </Mockup>
      <Mockup body="Actions that show what they do." title="Buttons">
        <Buttons />
      </Mockup>
      <Mockup body="Controls with a little life." title="Media">
        <Player />
      </Mockup>
      <Mockup
        body="Every step of a checkout, confirmed."
        title="Commerce"
        className="md:col-span-2"
      >
        <Checkout />
      </Mockup>
    </div>
  </section>
);

export { InUse };
