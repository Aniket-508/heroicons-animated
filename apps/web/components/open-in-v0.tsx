import type { CatalogIcon } from "@heroicons-animated/catalog";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { IconState } from "@/components/ui/icon-state";
import type { IconStatus } from "@/components/ui/icon-state";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ANALYTIC_EVENT, track } from "@/lib/analytics";

const V0Icon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 40 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M23.3919 0H32.9188C36.7819 0 39.9136 3.13165 39.9136 6.99475V16.0805H36.0006V6.99475C36.0006 6.90167 35.9969 6.80925 35.9898 6.71766L26.4628 16.079C26.4949 16.08 26.5272 16.0805 26.5595 16.0805H36.0006V19.7762H26.5595C22.6964 19.7762 19.4788 16.6139 19.4788 12.7508V3.68923H23.3919V12.7508C23.3919 12.9253 23.4054 13.0977 23.4316 13.2668L33.1682 3.6995C33.0861 3.6927 33.003 3.68923 32.9188 3.68923H23.3919V0Z" />
    <path d="M13.7688 19.0956L0 3.68759H5.53933L13.6231 12.7337V3.68759H17.7535V17.5746C17.7535 19.6705 15.1654 20.6584 13.7688 19.0956Z" />
  </svg>
);

/** Opens the icon's component in v0 through `/api/open-in-v0`. */
const OpenInV0Action = ({ name }: Pick<CatalogIcon, "name">) => {
  const [state, setState] = useState<IconStatus>("idle");

  const openInV0 = async () => {
    if (state !== "idle") return;

    try {
      setState("loading");
      track(ANALYTIC_EVENT.ICON_OPEN_IN_V0, { icon: `${name}.tsx` });
      const response = await fetch("/api/open-in-v0", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const { url } = (await response.json()) as { url: string | null };

      if (url && window.open(url, "_blank") === null) {
        toast.warning("Pop-up window blocked.", {
          description: "Click below to continue in a new tab.",
          duration: 5000,
          action: {
            label: "Open in new tab",
            onClick: () => window.open(url, "_blank"),
          },
        });
        setState("error");
      } else {
        setState("done");
      }
    } catch {
      toast.error("Failed to open in v0", {
        description: "Please try again later.",
      });
      setState("error");
    }
    setTimeout(() => setState("idle"), 2000);
  };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-label="Open in v0"
            onClick={openInV0}
            size="icon-lg"
            variant="secondary"
          />
        }
      >
        <IconState status={state}>
          <V0Icon aria-hidden="true" className="size-5!" />
        </IconState>
      </TooltipTrigger>
      <TooltipContent>Open in v0</TooltipContent>
    </Tooltip>
  );
};

export { OpenInV0Action };
