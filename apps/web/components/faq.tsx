import { useState } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { LINK } from "@/constants";
import { FAQ } from "@/lib/faq";
import { cn } from "@/lib/utils";

const Faq = () => {
  // One question is always open: pressing the open one leaves it open.
  const [open, setOpen] = useState<string[]>([FAQ[0].question]);

  return (
    <section className="view-container py-8 sm:py-12">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-16">
        <div>
          <h2 className="heading-section">Questions</h2>
          <p className="text-muted-foreground mt-2 font-sans text-base text-balance">
            Something missing?{" "}
            <a
              className={cn(
                buttonVariants({ variant: "link" }),
                "h-auto p-0 text-base"
              )}
              href={`${LINK.GITHUB}/issues`}
              rel="noopener noreferrer"
              target="_blank"
            >
              Ask on GitHub
            </a>
          </p>
        </div>
        {/* The navbar's look: items in one tinted tray, a tint on hover, and
          the open question and its answer raised white. */}
        <Accordion
          className="bg-secondary/60 gap-1 rounded-3xl p-2.5"
          onValueChange={(next) => {
            if (next.length > 0) {
              setOpen(next as string[]);
            }
          }}
          value={open}
        >
          {FAQ.map((item) => (
            <AccordionItem
              className="data-open:bg-card data-open:shadow-raised not-data-open:hover:bg-foreground/[0.04] rounded-2xl transition-colors not-last:border-b-0"
              key={item.question}
              value={item.question}
            >
              <AccordionTrigger className="px-5 py-4 text-base font-medium hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground max-w-[620px] px-5 pb-5 text-sm">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export { Faq };
