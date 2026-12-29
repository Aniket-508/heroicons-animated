// /skill: the heroicons-animated icon-design skill, a Pro agent skill that
// draws icons in Heroicons' style, audits and aligns the ones a project has,
// and traces references into clean SVG.
import { useState } from "react";

import { CopyCode } from "@/components/home/copy-code";
import { GetProLink, IconLink, useHovered } from "@/components/home/cta-links";
import { StyleGlyph } from "@/components/home/glyph";
import { Prompts } from "@/components/home/prompts";
import { SectionHeading } from "@/components/home/section-heading";
import { HoverIcon } from "@/components/hover-icon";
import { ProductCta } from "@/components/product-cta";
import { SiteFooter } from "@/components/site-footer";
import { Badge } from "@/components/ui/badge";
import { Raised } from "@/components/ui/raised";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DOCS = "/docs/pro/skill";

/** A "cloud upload" as an agent draws it on its own: heavy, square, off the grid. */
const GenericGlyph = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="square"
    strokeLinejoin="miter"
    strokeWidth={2.4}
    viewBox="0 0 24 24"
  >
    <path d="M6.2 18.6C3.4 18.6 1.9 16.7 1.9 14.6c0-2.3 1.8-4 4.1-4.1.6-3.2 3.1-5.3 6.2-5.3 3.4 0 5.9 2.4 6.3 5.6 2.2.2 3.8 1.9 3.8 4.1 0 2.2-1.7 3.7-4 3.7" />
    <path d="M12.3 20.4v-8.9M8.7 14.6l3.6-3.6 3.4 3.6" />
  </svg>
);

/** The same prompt, drawn without the skill and with it, on a 24-unit grid. */
const Compare = () => {
  const [view, setView] = useState("skill");

  return (
    <Raised
      caption={
        <p className="w-full text-center font-sans">
          “Draw a cloud upload icon that matches our set”
        </p>
      }
      className="w-full"
      panelClassName="items-center gap-6 px-6 py-8"
    >
      <Tabs onValueChange={(value) => setView(String(value))} value={view}>
        <TabsList>
          <TabsTrigger className="px-3" value="generic">
            Generic AI output
          </TabsTrigger>
          <TabsTrigger className="px-3" value="skill">
            With the skill
          </TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
        <span
          aria-hidden="true"
          className="text-foreground flex size-48 items-center justify-center rounded-2xl border bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[8px_8px]"
        >
          {view === "skill" ? (
            <StyleGlyph
              className="size-48"
              name="cloud-arrow-up"
              variant="outline"
            />
          ) : (
            <GenericGlyph className="size-48" />
          )}
        </span>
        <ul className="flex flex-col gap-2 font-mono text-xs">
          {(view === "skill"
            ? [
                ["grid", "24 × 24, 2px padding"],
                ["stroke", "1.5, round caps and joins"],
                ["curves", "Heroicons' arcs"],
                ["motion", "the arrow lifts"],
                ["audit", "0 issues"],
              ]
            : [
                ["grid", "off by 0.3"],
                ["stroke", "2.4, square caps"],
                ["curves", "free-hand"],
                ["motion", "none"],
                ["audit", "6 issues"],
              ]
          ).map(([label, value]) => (
            <li className="flex gap-3" key={label}>
              <span className="text-muted-foreground w-12">{label}</span>
              <span
                className={
                  view === "skill" ? "text-foreground" : "text-destructive"
                }
              >
                {value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Raised>
  );
};

const Hero = () => (
  <section className="view-container grid items-center gap-12 pt-14 pb-16 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-16 lg:pt-20">
    <div className="flex flex-col items-start">
      <Badge className="mb-6 h-6 px-2.5" variant="secondary">
        Skill · included in Pro
      </Badge>
      <h1 className="font-sans text-4xl font-semibold sm:text-6xl">
        The icon-design skill.
        <span className="text-neutral-400 dark:text-neutral-500">
          {" "}
          Your agent draws like Heroicons.
        </span>
      </h1>
      <p className="text-muted-foreground mt-6 max-w-[520px] font-sans text-lg text-balance">
        Teach your coding agent to draw the icon that&rsquo;s missing, in
        Heroicons&rsquo; grid, stroke and curves and with our animation
        conventions. It audits and aligns the icons you already have, and traces
        screenshots and logos into clean SVG.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <GetProLink />
        <IconLink href={DOCS} icon="book-open" variant="outline">
          Read the docs
        </IconLink>
      </div>
    </div>
    <Compare />
  </section>
);

const ABILITIES = [
  {
    body: "Asks what the icon stands for, picks the clearest metaphor, then draws it on Heroicons' 24-unit grid with their 1.5 stroke, round joins and arcs, and gives it a motion that fits.",
    icon: "pencil-square",
    title: "Draws new icons",
  },
  {
    body: "Finds icons off the grid, with mixed strokes or the wrong optical size, and fixes how they sit in buttons, toolbars and text, in light and dark.",
    icon: "viewfinder-circle",
    title: "Audits and aligns",
  },
  {
    body: "Turns a screenshot, sketch or logo into a clean SVG that matches the reference one to one, or redraws it in your set's style.",
    icon: "photo",
    title: "Traces references",
  },
  {
    body: "Decides whether a control needs an icon at all, and which concept reads best: share or export, settings or adjustments.",
    icon: "light-bulb",
    title: "Chooses the symbol",
  },
  {
    body: "Keeps a family consistent: names, sizes, filled and outline pairs, a manifest, and exports your framework can import.",
    icon: "rectangle-stack",
    title: "Delivers a family",
  },
  {
    body: "Runs an audit script over the SVGs it draws and the ones in your project, then checks each export beside text at its real size.",
    icon: "shield-check",
    title: "Checks its work",
  },
];

const Ability = ({ body, icon, title }: (typeof ABILITIES)[number]) => {
  const { hovered, handlers } = useHovered();

  return (
    <div
      className="bg-card shadow-raised flex flex-col rounded-3xl p-6"
      {...handlers}
    >
      <span className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-xl">
        <HoverIcon className="size-5" name={icon} playing={hovered} />
      </span>
      <h3 className="mt-5 font-sans text-lg font-medium">{title}</h3>
      <p className="text-muted-foreground mt-2 font-sans text-sm">{body}</p>
    </div>
  );
};

const Abilities = () => (
  <section className="view-container py-24">
    <SectionHeading
      description="The skill gives your agent the rules a Heroicons designer works by, and the order to apply them in, so what it draws sits beside the real set."
      eyebrow="What it does"
      muted="Not guesses."
      title="Icons drawn to a system."
    />
    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {ABILITIES.map((ability) => (
        <Ability key={ability.title} {...ability} />
      ))}
    </div>
  </section>
);

const STEPS = [
  {
    body: "Buy Pro and your licence key arrives by email.",
    title: "Get a key",
  },
  {
    body: "Run both at your project's root. The skill goes into .agents/skills; for Claude Code, add --agent claude to the second command.",
    code: "npx heroicons-animated login\nnpx heroicons-animated skill",
    title: "Install the skill",
  },
  {
    body: "Ask for an icon in plain words. The agent reads the skill and follows it.",
    title: "Ask your agent",
  },
];

const Install = () => (
  <section className="view-container scroll-mt-24 py-24" id="install">
    <SectionHeading
      center
      description="Works with Claude Code, Codex, Cursor and every agent that reads skills."
      eyebrow="Installation"
      muted="Two commands."
      title="Install it in your project."
    />
    <ol className="mx-auto grid max-w-[960px] gap-3 md:grid-cols-3">
      {STEPS.map((step, index) => (
        <li
          className="bg-card shadow-raised flex flex-col rounded-3xl p-6"
          key={step.title}
        >
          <span className="bg-secondary flex size-8 items-center justify-center rounded-full font-mono text-sm">
            {index + 1}
          </span>
          <h3 className="mt-5 font-sans text-lg font-medium">{step.title}</h3>
          <p className="text-muted-foreground mt-2 flex-1 font-sans text-sm">
            {step.body}
          </p>
          {step.code && <CopyCode className="mt-5" code={step.code} command />}
        </li>
      ))}
    </ol>
  </section>
);

const PROMPTS = [
  "Draw a “cloud upload” icon that matches the Heroicons in this project, and animate it.",
  "Audit the icons in src/components/toolbar and fix any that look off.",
  "Trace the logo in assets/partner.png into a 24px outline SVG.",
  "Which icon should the export button use? Draw it if Heroicons doesn't have one.",
  "Make solid versions of the custom icons in src/icons.",
];

const INCLUDED = [
  { icon: "document-text", label: "SKILL.md", note: "the workflow" },
  { icon: "book-open", label: "9 references", note: "one per decision" },
  { icon: "wrench-screwdriver", label: "icon_tool.py", note: "audit script" },
  { icon: "photo", label: "Examples", note: "SVGs and studies" },
  { icon: "squares-2x2", label: "Gallery", note: "to review a family" },
  { icon: "arrow-path", label: "Updates", note: "for life" },
];

const IncludedItem = ({ icon, label, note }: (typeof INCLUDED)[number]) => {
  const { hovered, handlers } = useHovered();

  return (
    <li
      className="bg-card shadow-raised flex h-16 items-center gap-3 rounded-2xl px-4"
      {...handlers}
    >
      <HoverIcon className="size-5" name={icon} playing={hovered} />
      <span className="font-sans text-sm font-medium">{label}</span>
      <span className="text-muted-foreground ml-auto font-sans text-xs">
        {note}
      </span>
    </li>
  );
};

const SkillPage = () => (
  <div className="not-prose" data-site-page>
    <Hero />
    <Abilities />
    <Install />
    <section className="view-container py-24">
      <SectionHeading
        center
        description="Paste one into your agent in a project with the skill installed."
        eyebrow="Try it"
        muted="Plain words."
        title="Prompts to start with."
      />
      <Prompts
        note="The agent picks the right part of the skill for each one"
        prompts={PROMPTS}
      />
    </section>
    <section className="view-container py-24">
      <SectionHeading
        description="Everything the skill holds, in your project, versioned with your code."
        eyebrow="What's included"
        muted="Yours to keep."
        title="One folder."
      />
      <ul className="bg-secondary/60 grid gap-1.5 rounded-3xl p-1.5 sm:grid-cols-2 lg:grid-cols-3">
        {INCLUDED.map((item) => (
          <IncludedItem key={item.label} {...item} />
        ))}
      </ul>
    </section>
    <ProductCta
      accent="drawn your way."
      body="The skill comes with Pro, with every icon, style and sharp corner, the MCP server and the CLI, for one payment."
      secondary={{ href: DOCS, icon: "book-open", label: "Read the docs" }}
      title="The missing icon,"
    />
    <SiteFooter />
  </div>
);

export { SkillPage };
