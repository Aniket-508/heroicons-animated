import type { CatalogIcon } from "@heroicons-animated/catalog";
import { useState } from "react";
import { toast } from "sonner";

import { V0Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { IconState } from "@/components/ui/icon-state";
import type { IconStatus } from "@/components/ui/icon-state";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ANALYTIC_EVENT, track } from "@/lib/analytics";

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
        toast.warning("Pop-up blocked", {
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
      toast.error("Couldn't open in v0. Try again later.");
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
