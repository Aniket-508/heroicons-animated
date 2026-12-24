import { ClipboardDocumentIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { IconState } from "@/components/ui/icon-state";
import type { IconStatus } from "@/components/ui/icon-state";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PACKAGE_MANAGER } from "@/constants";
import { ANALYTIC_EVENT, track } from "@/lib/analytics";
import { getCLICommand, getRegistryPathPrefix, getShadcnCLI } from "@/lib/cli";
import { getPackageManagerPrefix } from "@/lib/get-package-manager-prefix";
import { usePackageManager } from "@/lib/package-manager";
import { cn } from "@/lib/utils";

interface CliBlockProps {
  /** The icon the shadcn command adds. */
  name: string;
  className?: string;
}

/** The shadcn CLI command for one icon, per package manager. */
const CliBlock = ({ name, className }: CliBlockProps) => {
  const [state, setState] = useState<IconStatus>("idle");
  const { packageManager, setPackageManager } = usePackageManager();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getCLICommand(packageManager, name));
      setState("done");
      track(ANALYTIC_EVENT.ICON_COPY_TERMINAL, { icon: name, packageManager });
    } catch {
      toast.error("Couldn't copy to the clipboard");
      setState("error");
    }
    setTimeout(() => setState("idle"), 2000);
  };

  return (
    <Tabs
      className={cn("w-full", className)}
      onValueChange={setPackageManager}
      value={packageManager}
    >
      <TabsList>
        {Object.values(PACKAGE_MANAGER).map((pm) => (
          <TabsTrigger className="font-mono" key={pm} value={pm}>
            {pm}
          </TabsTrigger>
        ))}
      </TabsList>
      {Object.values(PACKAGE_MANAGER).map((pm) => (
        <TabsContent key={pm} value={pm}>
          <div className="bg-card flex items-center gap-1 rounded-xl border pr-1.5">
            <ScrollArea className="min-w-0 flex-1">
              <p className="px-4 py-3 font-mono text-sm whitespace-nowrap">
                <span className="text-muted-foreground">
                  {getPackageManagerPrefix(pm)}
                </span>{" "}
                {getShadcnCLI()} add {getRegistryPathPrefix()}
                <span className="text-primary">{name}</span>
              </p>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
            <Button
              aria-label="Copy to clipboard"
              disabled={state !== "idle"}
              onClick={handleCopy}
              size="icon"
              variant="ghost"
            >
              <IconState status={state}>
                <ClipboardDocumentIcon aria-hidden="true" />
              </IconState>
            </Button>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
};

export { CliBlock };
