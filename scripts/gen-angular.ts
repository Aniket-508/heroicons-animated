/**
 * Generates @heroicons-animated/angular with a dual animation engine:
 *   mode="css"    (default) — CSS keyframes, no @angular/animations runtime
 *   mode="motion"           — @angular/animations trigger
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { cssProp, isTransformProp, loadIcons } from "./lib/gen";
import type { Node } from "./lib/gen";
import { hasStates } from "./lib/states";

const PKG_DIR = path.join(process.cwd(), "packages/angular");
const ICONS_DIR = path.join(PKG_DIR, "src/icons");

const transform = (prop: string, value: number): string => {
  switch (prop) {
    case "rotate": {
      return `rotate(${value}deg)`;
    }
    case "scale": {
      return `scale(${value})`;
    }
    case "x":
    case "translateX": {
      return `translateX(${value}px)`;
    }
    case "y":
    case "translateY": {
      return `translateY(${value}px)`;
    }
    default: {
      return `scale(${value})`;
    }
  }
};

const isOpacity = (prop: string) => prop === "opacity" || prop === "pathLength";

const nodeToTemplate = (nodes: Node[]): string =>
  nodes
    .map(([tag, attrs]) => {
      const attrStr = Object.entries(attrs)
        .map(
          ([k, v]) =>
            `${k}="${v.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}"`
        )
        .join(" ");
      return `      <${tag} ${attrStr} />`;
    })
    .join("\n");

const cssStyles = (
  name: string,
  anim: { prop: string; keyframes: number[]; duration: number }
): string => {
  const n = anim.keyframes.length > 1 ? anim.keyframes.length : 2;
  const steps: string[] = [];
  for (let i = 0; i < n; i += 1) {
    const value = anim.keyframes[Math.min(i, anim.keyframes.length - 1)];
    const pct = Math.round((i / (n - 1)) * 100);
    const decl = isTransformProp(anim.prop)
      ? `transform: ${cssProp(anim.prop, value)}`
      : `${anim.prop}: ${value}`;
    steps.push(`          ${pct}% { ${decl}; }`);
  }
  const kf = `heroicon-${name}`;
  return `      :host {
        display: inline-block;
      }

      .icon-svg {
        transform-box: fill-box;
        transform-origin: center;
      }

      .icon-svg.animate {
        animation: ${kf} ${anim.duration}s ease-in-out;
      }

      @keyframes ${kf} {
${steps.join("\n")}
      }`;
};

const motionKeyframes = (anim: {
  prop: string;
  keyframes: number[];
  duration: number;
}): string => {
  const prop = isOpacity(anim.prop) ? "opacity" : anim.prop;
  const values = anim.keyframes;
  const n = values.length > 1 ? values.length : 2;
  const styles: string[] = [];
  for (let i = 0; i < n; i += 1) {
    const value = values[Math.min(i, values.length - 1)];
    const offset = +(i / (n - 1)).toFixed(4);
    const decl =
      prop === "opacity"
        ? `opacity: ${value}`
        : `transform: "${transform(prop, value)}"`;
    styles.push(`          style({ ${decl}, offset: ${offset} }),`);
  }
  const neutral =
    prop === "opacity"
      ? `style({ opacity: 1 })`
      : `style({ transform: "${transform(prop, prop === "scale" ? 1 : 0)}" })`;
  const durMs = Math.round(anim.duration * 1000);
  return `      transition("normal => animate", [
        animate("${durMs}ms ease-in-out", keyframes([
${styles.join("\n")}
        ])),
      ]),
      transition("animate => normal", [
        animate("200ms ease-in-out", ${neutral}),
      ]),`;
};

const iconFile = (
  name: string,
  pascal: string,
  nodes: Node[],
  anim: { prop: string; keyframes: number[]; duration: number }
): string => {
  const children = nodeToTemplate(nodes);
  const states = hasStates(name);
  const svgAttrs = `xmlns="http://www.w3.org/2000/svg"
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      [attr.stroke]="color()"
      [attr.stroke-width]="strokeWidth()"
      stroke-linecap="round"
      stroke-linejoin="round"`;

  return `import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  signal,${states ? "\n  viewChild," : ""}
} from "@angular/core";${states ? '\nimport type { ElementRef } from "@angular/core";' : ""}
import {
  animate,
  keyframes,
  style,
  transition,
  trigger,
} from "@angular/animations";

${states ? 'import { injectStateDrawing } from "../inject-state-drawing.js";\nimport type { IconState } from "../icon-state.js";\n' : ""}import { injectIconTrigger } from "../inject-icon-trigger.js";
import type { IconTrigger } from "../icon-trigger.js";
${states ? `import { states } from "../states/${name}.js";\n` : ""}
@Component({
  selector: "ha-${name}",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    "[attr.aria-label]": "'${name}'",
    role: "img",
  },
  animations: [
    trigger("heroicon", [
${motionKeyframes(anim)}
    ]),
  ],
  template: \`${
    states
      ? `@if (state() !== "idle") {
  <svg
    ${svgAttrs}
  >
    <g #drawing></g>
  </svg>
} @else if (mode() === "motion") {`
      : '@if (mode() === "motion") {'
  }
  <svg
    [@heroicon]="motionState()"
    ${svgAttrs}
    class="icon-svg"
  >
${children}
  </svg>
} @else {
  <svg
    ${svgAttrs}
    class="icon-svg"
    [class.animate]="shouldAnimate()"
  >
${children}
  </svg>
}\`,
  styles: [
    \`
${cssStyles(name, anim)}
    \`,
  ],
})
export class ${pascal}Icon {
  readonly color = input("currentColor");
  readonly size = input(28);
  readonly strokeWidth = input(1.5);
  readonly animate = input(false);
  readonly mode = input<"css" | "motion">("css");
  /** What plays the icon by itself. */
  readonly trigger = input<IconTrigger>("hover");
${
  states
    ? `  /** What the icon shows; while it isn't idle, nothing else plays the icon. */
  readonly state = input<IconState>("idle");

  private readonly drawing = viewChild<ElementRef<SVGGElement>>("drawing");
`
    : ""
}
  protected isPlaying = signal(false);
  protected motionState = computed(() =>
    this.mode() === "motion" && (this.animate() || this.isPlaying())
      ? "animate"
      : "normal"
  );
  protected shouldAnimate = computed(() =>
    this.mode() === "css" && (this.animate() || this.isPlaying())
  );

  constructor() {
    injectIconTrigger(
      this.trigger,
      {
        start: () => this.isPlaying.set(true),
        stop: () => this.isPlaying.set(false),
      }${states ? ',\n      () => this.state() !== "idle"' : ""}
    );${states ? "\n    injectStateDrawing(this.drawing, states, this.state);" : ""}
  }
}
`;
};

const main = () => {
  const icons = loadIcons();

  rmSync(ICONS_DIR, { recursive: true, force: true });
  mkdirSync(ICONS_DIR, { recursive: true });

  for (const icon of icons) {
    writeFileSync(
      path.join(ICONS_DIR, `${icon.name}.ts`),
      iconFile(icon.name, icon.pascal, icon.node, icon.animation)
    );
  }

  const barrel = icons
    .map(
      (i) =>
        `export { ${i.pascal}Icon, ${i.pascal}Icon as ${i.pascal} } from "./icons/${i.name}.js";`
    )
    .join("\n");

  writeFileSync(
    path.join(PKG_DIR, "src/index.ts"),
    `// Auto-generated barrel file - do not edit manually
// Generated by scripts/gen-angular.ts

// Icons
${barrel}
export type { IconState } from "./icon-state.js";
export type { IconTrigger } from "./icon-trigger.js";
`
  );

  const pkgPath = path.join(PKG_DIR, "package.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf-8")) as Record<string, any>;
  pkg.peerDependencies = {
    "@angular/animations": "^19.0.0",
    "@angular/common": "^19.0.0",
    "@angular/core": "^19.0.0",
  };
  pkg.peerDependenciesMeta = { "@angular/animations": { optional: true } };
  pkg.devDependencies = {
    "@angular/animations": "^19.2.0",
    ...pkg.devDependencies,
  };
  writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);

  writeFileSync(
    path.join(PKG_DIR, "README.md"),
    `# @heroicons-animated/angular

Animated [Heroicons](https://heroicons.com) for Angular with two animation
engines:

- \`mode="css"\` (default) — pure CSS keyframes, no extra setup.
- \`mode="motion"\` — \`@angular/animations\` (requires \`provideAnimations()\`).

## Installation

\`\`\`bash
pnpm add @heroicons-animated/angular
\`\`\`

For \`mode="motion"\`, enable the animation provider once in your app:

\`\`\`ts
import { provideAnimations } from "@angular/platform-browser/animations";

bootstrapApplication(App, { providers: [provideAnimations()] });
\`\`\`

## Usage

\`\`\`ts
import { Component } from "@angular/core";
import { BeakerIcon } from "@heroicons-animated/angular";

@Component({
  imports: [BeakerIcon],
  template: \`
    <ha-beaker [size]="32" color="orange" [strokeWidth]="2.5" />
    <!-- or, JS-driven animation -->
    <ha-beaker [size]="32" mode="motion" />
  \`,
})
export class AppComponent {}
\`\`\`

Icons animate on hover by default. Pass \`[animate]="true"\` to run the animation
on its own.

## License

MIT
`
  );

  console.log(
    `Generated angular package (css + motion): ${icons.length} icons`
  );
};

main();
