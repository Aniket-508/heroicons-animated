import { ICONS } from "@heroicons-animated/catalog";
import type { ComponentType } from "react";

import { IconLibrary } from "@/components/icon-library";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { LINK, SITE } from "@/constants";
import { kebabToPascalCase } from "@/lib/kebab-to-pascal";

// The Pro library, when `pnpm site` in the Pro repo has pulled it into
// `pro/` (see scripts/pull-pro.mjs); otherwise the free one.
const pulled = import.meta.glob<{
  IconLibrary: ComponentType<{
    initialName?: string;
    initialCategory?: string;
  }>;
}>("../pro/library.tsx", { eager: true });
const ProLibrary = Object.values(pulled)[0]?.IconLibrary;

type Props = {
  /** The icon this page is about; none for the library and category pages. */
  name?: string;
  /** The category this page is about (`/icons/<category>[/<name>]`, Pro only). */
  category?: string;
};

const IconPage = ({ name, category }: Props) => {
  const icon = name ? ICONS.find((item) => item.name === name) : undefined;

  return (
    <div className="not-prose" data-site-page>
      {icon && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareSourceCode",
            name: kebabToPascalCase(icon.name),
            description: `Animated ${icon.name} icon component for React`,
            codeRepository: LINK.GITHUB,
            programmingLanguage: ["TypeScript", "React"],
            license: LINK.LICENSE,
            isPartOf: {
              "@type": "SoftwareSourceCode",
              name: SITE.NAME,
              url: SITE.URL,
            },
            keywords: icon.keywords.join(", "),
          }}
        />
      )}
      {ProLibrary ? (
        <ProLibrary initialCategory={category} initialName={name} />
      ) : (
        <IconLibrary initialName={icon?.name} />
      )}
      {/* Under the library, which fills the viewport from `lg`: scroll past it. */}
      <SiteFooter />
    </div>
  );
};

export { IconPage };
