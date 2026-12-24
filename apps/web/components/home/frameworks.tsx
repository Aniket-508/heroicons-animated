// Every platform with a heroicons-animated package, and the two commands that
// get an icon into a project.
import { CopyCode } from "@/components/home/copy-code";
import { SectionHeading } from "@/components/home/section-heading";
import { HoverIcon } from "@/components/hover-icon";
import { FrameworkLogo } from "@/components/icons";
import type { FrameworkMark } from "@/components/icons";
import { FRAMEWORKS, SITE } from "@/constants";

/** Each platform's mark; the native ones without a mark show a device. */
const MARK: Partial<Record<(typeof FRAMEWORKS)[number], FrameworkMark>> = {
  Angular: "angular",
  Astro: "astro",
  Hono: "hono",
  Preact: "preact",
  React: "react",
  "React Native": "react",
  Solid: "solid",
  Svelte: "svelte",
  "Vanilla JS": "javascript",
  Vue: "vue",
};

const Frameworks = () => (
  <section className="view-container py-24">
    <div className="grid gap-12 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-16">
      <div>
        <SectionHeading
          className="mb-8"
          description="A package for every platform, plain SVG for everything else, and a shadcn registry that copies an icon straight into your components."
          muted="Whatever you ship."
          title={`${FRAMEWORKS.length} frameworks.`}
        />
        <div className="flex flex-col gap-2">
          <CopyCode
            code="npm install @heroicons-animated/react motion"
            command
          />
          <CopyCode
            code={`npx shadcn@latest add ${SITE.URL.replace("https://", "")}/r/bell.json`}
            command
          />
        </div>
      </div>
      <div className="bg-secondary/60 grid grid-cols-2 content-start gap-1.5 rounded-3xl p-1.5 sm:grid-cols-3">
        {FRAMEWORKS.map((framework) => {
          const mark = MARK[framework];
          return (
            <div
              className="bg-card shadow-raised flex h-16 items-center gap-3 rounded-2xl px-4 font-sans text-sm"
              key={framework}
            >
              {mark ? (
                <FrameworkLogo className="size-5" mark={mark} />
              ) : (
                <HoverIcon className="size-5" name="device-phone-mobile" />
              )}
              {framework}
            </div>
          );
        })}
        <div className="bg-card shadow-raised flex h-16 items-center gap-3 rounded-2xl px-4 font-sans text-sm">
          <FrameworkLogo className="size-5" mark="svg" />
          Plain SVG
        </div>
        <div className="bg-card shadow-raised flex h-16 items-center gap-3 rounded-2xl px-4 font-sans text-sm">
          <HoverIcon className="size-5" name="cube" />
          shadcn registry
        </div>
      </div>
    </div>
  </section>
);

export { Frameworks };
