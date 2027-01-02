import { CheckIcon } from "@heroicons/react/24/outline";
import { useEffect, useRef, useState } from "react";

import { StyleIcon } from "@/components/home/style-matrix";
import { TestimonialCard } from "@/components/testimonials";
import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Digits } from "@/components/ui/digits";
import { PRICING, PRO, proCheckoutUrl, REGULAR_PRICING } from "@/constants";
import { TESTIMONIALS } from "@/lib/testimonials";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    id: "personal",
    name: "Personal",
    note: "1 seat",
    price: PRICING.PERSONAL,
    regular: REGULAR_PRICING.PERSONAL,
  },
  {
    id: "team",
    name: "Team",
    note: `${PRICING.TEAM_SEATS} seats`,
    price: PRICING.TEAM,
    regular: REGULAR_PRICING.TEAM,
  },
] as const;

const FEATURES = [
  "Pay once, no subscription",
  `${PRO.STYLES.length} styles and a sound for every icon`,
  "Pro registry, CLI and ZIP downloads",
];

/** Big glass icons filling the dialog's left panel, cropped by its edges. */
const ART = [
  { className: "-top-6 -left-8 size-60 -rotate-12", name: "rocket-launch" },
  { className: "top-[34%] -right-10 size-52 rotate-12", name: "bell" },
  { className: "-bottom-8 -left-8 size-60 -rotate-12", name: "lock-closed" },
];
const CYCLE_MS = 1600;

/** The art, its icons playing one after another. */
const Art = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setStep((current) => current + 1),
      CYCLE_MS
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative m-2 hidden overflow-hidden rounded-2xl bg-linear-to-br from-violet-400 to-violet-700 text-white md:block"
    >
      {ART.map(({ className, name }, index) => (
        <StyleIcon
          className={cn("absolute drop-shadow-xl", className)}
          key={name}
          name={name}
          playing={step % ART.length === index}
          prefix={`reminder-${name}`}
          variant="glass"
        />
      ))}
    </div>
  );
};

/** The testimonials drifting past in one row, paused while pointed at. */
const Quotes = () => (
  <div className="group -mx-1 overflow-hidden mask-x-from-90% motion-reduce:overflow-x-auto">
    <div className="animate-marquee flex w-max py-1 group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
      {/* Twice, so the loop has no seam. */}
      {[false, true].map((copy) => (
        <div
          aria-hidden={copy}
          className={cn("flex gap-2 pr-2", copy && "motion-reduce:hidden")}
          key={String(copy)}
        >
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard
              className="bg-muted/60 hover:bg-muted w-60 gap-3 rounded-xl p-3.5 shadow-none [&_p]:text-sm"
              key={testimonial.id}
              tabIndex={copy ? -1 : undefined}
              testimonial={testimonial}
            />
          ))}
        </div>
      ))}
    </div>
  </div>
);

const ProReminderDialog = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const [chosen, setChosen] = useState<(typeof PLANS)[number]>(PLANS[0]);
  const popup = useRef<HTMLDivElement>(null);

  return (
    <Dialog
      onOpenChange={(next) => {
        if (!next) {
          onClose();
        }
      }}
      open={open}
    >
      {/* It opens by itself, so focus lands on the dialog, not on a control. */}
      <DialogContent
        className="grid max-w-[480px] md:max-w-[840px] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
        initialFocus={popup}
        ref={popup}
      >
        <Art />
        <div className="flex min-w-0 flex-col gap-5 p-6 font-sans sm:p-8">
          <div className="pr-8">
            <DialogTitle>
              Get all <Digits>{PRO.ICONS.toLocaleString("en-US")}</Digits> icons
            </DialogTitle>
            <DialogDescription className="mt-1">
              Every one moves and sounds like the thing it shows.
            </DialogDescription>
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className="sr-only">Plan</legend>
            {PLANS.map((plan) => (
              <label
                className="has-checked:bg-primary/8 has-checked:ring-primary shadow-edge has-focus-visible:outline-ring flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 text-sm outline-offset-2 transition-colors has-checked:shadow-none has-checked:ring-2 has-checked:ring-inset has-focus-visible:outline-2"
                key={plan.id}
              >
                <input
                  checked={chosen.id === plan.id}
                  className="accent-primary size-4 shrink-0 outline-none"
                  name="pro-reminder-plan"
                  onChange={() => setChosen(plan)}
                  type="radio"
                  value={plan.id}
                />
                <span className="font-medium">{plan.name}</span>
                <span className="text-muted-foreground">{plan.note}</span>
                <span className="ml-auto flex items-baseline gap-1.5 font-mono tabular-nums">
                  <s className="text-muted-foreground text-xs">
                    ${plan.regular}
                  </s>
                  <span className="text-base">${plan.price}</span>
                </span>
              </label>
            ))}
          </fieldset>

          <ul className="flex flex-col gap-2 text-sm">
            {FEATURES.map((feature) => (
              <li className="flex items-center gap-2.5" key={feature}>
                <CheckIcon
                  aria-hidden="true"
                  className="text-primary size-4 shrink-0"
                />
                {feature}
              </li>
            ))}
          </ul>

          <Quotes />

          <div className="flex flex-col items-center gap-3">
            <a
              className={cn(buttonVariants({ size: "lg" }), "w-full")}
              href={proCheckoutUrl(chosen.id)}
            >
              Get {chosen.name} for ${chosen.price}
            </a>
            <a
              className="text-muted-foreground hover:text-foreground text-sm underline underline-offset-4"
              href="/login"
            >
              I have a license
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProReminderDialog;
