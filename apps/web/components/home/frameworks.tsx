import { FrameworkLogo, VercelLogo } from "@/components/icons";
import type { FrameworkMark } from "@/components/icons";
import { Digits } from "@/components/ui/digits";
import { FRAMEWORKS, LINK } from "@/constants";

const MARKS: Partial<Record<(typeof FRAMEWORKS)[number], FrameworkMark>> = {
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

/** Where the icons run, and who backs the project. */
const Frameworks = () => (
  <section className="view-container flex flex-col items-center gap-7 pb-16">
    <h2 className="text-muted-foreground font-sans text-sm">
      One set, <Digits>{FRAMEWORKS.length}</Digits> frameworks, plus plain SVG
    </h2>
    <ul className="flex max-w-[920px] flex-wrap justify-center gap-x-7 gap-y-4">
      {FRAMEWORKS.map((name) => {
        const mark = MARKS[name];
        return (
          <li
            className="flex items-center gap-2 font-sans text-base font-medium"
            key={name}
          >
            {mark && <FrameworkLogo className="size-5" mark={mark} />}
            {name}
          </li>
        );
      })}
    </ul>
    <a
      className="text-muted-foreground hover:text-foreground flex items-center gap-2.5 font-sans text-sm transition-colors"
      href={LINK.VERCEL_OSS}
      rel="noopener noreferrer"
      target="_blank"
    >
      Part of the
      <VercelLogo className="text-foreground text-lg" />
      Open Source Program
    </a>
  </section>
);

export { Frameworks };
