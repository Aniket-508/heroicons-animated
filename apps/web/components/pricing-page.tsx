import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/home/final-cta";
import { PricingTable } from "@/components/pricing-table";
import { SiteFooter } from "@/components/site-footer";
import { PRO } from "@/constants";

const PricingPage = () => (
  <div className="not-prose" data-site-page>
    <section className="view-container pt-16 pb-12 sm:pt-24">
      <div className="mx-auto mb-14 flex max-w-[640px] flex-col items-center text-center">
        <p className="text-primary font-mono text-xs tracking-wider uppercase">
          Pricing
        </p>
        <h1 className="mt-3 font-sans text-[40px] leading-[1.05] font-semibold tracking-[-0.04em] sm:text-[56px]">
          Free forever.
          <span className="text-neutral-400 dark:text-neutral-500">
            {" "}
            Pro, once.
          </span>
        </h1>
        <p className="text-muted-foreground mt-5 font-sans text-[17px] leading-relaxed">
          The animated outline and solid icons, each with its sound, are free
          and MIT licensed. Pro adds {PRO.NEW_ICONS.toLocaleString("en-US")} new
          icons with sound, duostroke, duosolid, contrast and glass styles, and
          sharp corners, for one payment.
        </p>
      </div>
      <PricingTable />
    </section>
    <Faq />
    <FinalCta />
    <SiteFooter />
  </div>
);

export { PricingPage };
