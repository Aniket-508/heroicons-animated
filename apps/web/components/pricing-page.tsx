import { Faq } from "@/components/faq";
import { PricingTable } from "@/components/pricing-table";
import { ProductCta } from "@/components/product-cta";
import { SiteFooter } from "@/components/site-footer";
import { Digits } from "@/components/ui/digits";
import { PRO } from "@/constants";

const PricingPage = () => (
  <div className="not-prose" data-site-page>
    <section className="view-container pt-10 pb-8 sm:pt-16 sm:pb-12">
      <div className="mx-auto mb-8 flex max-w-[640px] flex-col items-center text-center">
        <h1 className="heading-page">
          Free icons
          <span className="text-neutral-400 dark:text-neutral-500">
            {" "}
            and Pro for one payment
          </span>
        </h1>
        <p className="text-muted-foreground mt-4 font-sans text-base text-balance sm:text-lg">
          The animated outline and solid icons, each with its sound, are free
          and MIT licensed. Pro adds{" "}
          <Digits>{PRO.NEW_ICONS.toLocaleString("en-US")}</Digits> new icons
          with sound, duostroke, duosolid, contrast and glass styles, and sharp
          corners, for one payment.
        </p>
      </div>
      <PricingTable />
    </section>
    <Faq />
    <ProductCta />
    <SiteFooter />
  </div>
);

export { PricingPage };
