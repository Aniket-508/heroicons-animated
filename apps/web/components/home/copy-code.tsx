import { ClipboardDocumentIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { IconState } from "@/components/ui/icon-state";
import type { IconStatus } from "@/components/ui/icon-state";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

/** Copies `text`, and the state for an IconState: a check, then idle again. */
const useCopy = (text: string) => {
  const [state, setState] = useState<IconStatus>("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      toast.error("Couldn't copy to the clipboard");
      setState("error");
    }
    setTimeout(() => setState("idle"), 2000);
  };

  return { copy, state };
};

/**
 * Code to copy: one command (with a `$` prompt) or a block, with a file name
 * over it when it has one, and a copy button that confirms with a check.
 */
const CopyCode = ({
  code,
  file,
  command = false,
  className,
}: {
  code: string;
  /** The file it goes in, shown over the code. */
  file?: string;
  /** A terminal command: a prompt before each line. */
  command?: boolean;
  className?: string;
}) => {
  const { copy, state } = useCopy(code);

  return (
    <div
      className={cn(
        "bg-card shadow-edge relative min-w-0 overflow-hidden rounded-xl",
        className
      )}
    >
      {file && (
        <p className="text-muted-foreground border-b px-4 py-2 font-mono text-xs">
          {file}
        </p>
      )}
      <ScrollArea className="min-w-0">
        <div className="py-3 pr-12 pl-4 font-mono text-sm whitespace-pre">
          {command
            ? code.split("\n").map((line) => (
                <span className="block" key={line}>
                  {line.startsWith(" ") ? null : (
                    <span className="text-muted-foreground select-none">
                      ${" "}
                    </span>
                  )}
                  {line}
                </span>
              ))
            : code}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
      <Button
        aria-label="Copy to clipboard"
        className={cn(
          "bg-card absolute right-1.5",
          file ? "top-10" : "top-1.5"
        )}
        disabled={state !== "idle"}
        onClick={copy}
        size="icon"
        variant="ghost"
      >
        <IconState status={state}>
          <ClipboardDocumentIcon aria-hidden="true" />
        </IconState>
      </Button>
    </div>
  );
};

export { CopyCode, useCopy };
