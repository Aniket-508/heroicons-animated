import { ICONS } from "@heroicons-animated/catalog";

import { Faq } from "@/components/faq";
import { Bento } from "@/components/home/bento";
import { Compare } from "@/components/home/compare";
import { FinalCta } from "@/components/home/final-cta";
import { Frameworks } from "@/components/home/frameworks";
import { Hero } from "@/components/home/hero";
import { InUse } from "@/components/home/in-use";
import { ProBand } from "@/components/home/pro-band";
import { JsonLd } from "@/components/json-ld";
import { PricingSection } from "@/components/pricing-table";
import { SiteFooter } from "@/components/site-footer";
import { LINK, SITE } from "@/constants";
import { FAQ } from "@/lib/faq";

const SOFTWARE_SOURCE_CODE = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: SITE.NAME,
  description: SITE.DESCRIPTION.LONG,
  url: SITE.URL,
  codeRepository: LINK.GITHUB,
  programmingLanguage: ["TypeScript", "JavaScript"],
  runtimePlatform: "Node.js",
  license: LINK.LICENSE,
  author: { "@type": "Person", name: SITE.AUTHOR.NAME, url: LINK.TWITTER },
  maintainer: { "@type": "Person", name: SITE.AUTHOR.NAME, url: LINK.TWITTER },
  keywords: SITE.KEYWORDS,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
  },
  isAccessibleForFree: true,
  numberOfItems: ICONS.length,
};

const FAQ_PAGE = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

const HomePage = () => (
  <div className="not-prose" data-site-page>
    <JsonLd data={SOFTWARE_SOURCE_CODE} />
    <JsonLd data={FAQ_PAGE} />
    <Hero />
    <Frameworks />
    <InUse />
    <Bento />
    <ProBand />
    <Compare />
    <PricingSection />
    <Faq />
    <FinalCta />
    <SiteFooter />
  </div>
);

export { HomePage };
