import { ClipboardDocumentIcon } from "@heroicons/react/24/outline";

import { useCopy } from "@/components/home/copy-code";
import { Button } from "@/components/ui/button";
import { IconState } from "@/components/ui/icon-state";
import { Raised } from "@/components/ui/raised";

const PromptRow = ({ prompt }: { prompt: string }) => {
  const { copy, state } = useCopy(prompt);

  return (
    <li className="hover:bg-muted/60 flex items-center gap-3 rounded-xl py-1 pr-1 pl-4 transition-colors">
      <p className="flex-1 py-2 font-sans text-sm">{prompt}</p>
      <Button
        aria-label="Copy prompt"
        disabled={state !== "idle"}
        onClick={copy}
        size="icon"
        variant="ghost"
      >
        <IconState status={state}>
          <ClipboardDocumentIcon aria-hidden="true" />
        </IconState>
      </Button>
    </li>
  );
};

/** Prompts to paste into an agent, each with a copy button, and a line on how to use them. */
const Prompts = ({ prompts, note }: { prompts: string[]; note: string }) => (
  <Raised
    caption={<p className="w-full text-center font-sans">{note}</p>}
    className="mx-auto max-w-[720px]"
    panelClassName="p-1.5"
  >
    <ul className="flex flex-col gap-0.5">
      {prompts.map((prompt) => (
        <PromptRow key={prompt} prompt={prompt} />
      ))}
    </ul>
  </Raised>
);

export { Prompts };
