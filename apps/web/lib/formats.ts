import type { IconState } from "@heroicons-animated/catalog";

import { kebabToPascalCase, reactComponentName } from "./kebab-to-pascal";

export type FormatId =
  | "svg"
  | "react"
  | "vue"
  | "svelte"
  | "solid"
  | "angular"
  | "preact"
  | "astro"
  | "react-native"
  | "hono"
  | "vanilla";

export interface Format {
  id: FormatId;
  label: string;
  /** One line under the picker describing what Copy gives you. */
  hint: string;
  /** File extension Download saves, when the format is a file. */
  download?: "svg" | "tsx";
}

export const FORMATS: readonly Format[] = [
  {
    id: "svg",
    label: "SVG",
    hint: "Self-contained SVG that animates on hover, no JavaScript.",
    download: "svg",
  },
  {
    id: "react",
    label: "React",
    hint: "Standalone .tsx component. Needs motion.",
    download: "tsx",
  },
  { id: "vue", label: "Vue", hint: "Uses @heroicons-animated/vue." },
  { id: "svelte", label: "Svelte", hint: "Uses @heroicons-animated/svelte." },
  { id: "solid", label: "Solid", hint: "Uses @heroicons-animated/solid." },
  {
    id: "angular",
    label: "Angular",
    hint: "Uses @heroicons-animated/angular.",
  },
  { id: "preact", label: "Preact", hint: "Uses @heroicons-animated/preact." },
  { id: "astro", label: "Astro", hint: "Uses @heroicons-animated/astro." },
  {
    id: "react-native",
    label: "React Native",
    hint: "Uses @heroicons-animated/react-native.",
  },
  { id: "hono", label: "Hono", hint: "Uses @heroicons-animated/hono." },
  {
    id: "vanilla",
    label: "Vanilla JS",
    hint: "Uses @heroicons-animated/core.",
  },
];

export interface ExportOptions {
  name: string;
  /** What the icon shows. */
  state: IconState;
  size: number;
  /** Hex color, or null to keep `currentColor`. */
  color: string | null;
  /** Stroke width in pixels at the chosen size. */
  strokeWidth: number;
  /** Let the stroke grow and shrink with the size instead of keeping its pixel width. */
  scaleStroke: boolean;
}

const DEFAULT_STROKE = 1.5;
const VIEWBOX = 24;

/**
 * The `stroke-width` attribute for the 24-unit viewBox. A scaling stroke keeps
 * its attribute; a fixed one is converted so it renders at `strokeWidth`
 * pixels whatever the size.
 */
export const strokeAttribute = ({
  size,
  strokeWidth,
  scaleStroke,
}: Pick<ExportOptions, "size" | "strokeWidth" | "scaleStroke">) =>
  Math.round(
    (scaleStroke ? strokeWidth : (strokeWidth * VIEWBOX) / size) * 100
  ) / 100;

const staticSvgs = import.meta.glob<string>(
  "../../../packages/static/icons/*.svg",
  { query: "?raw", import: "default" }
);

const stateSvgs = import.meta.glob<string>(
  "../../../packages/static/states/*.svg",
  { query: "?raw", import: "default" }
);

const loadStaticSvg = (name: string, state: IconState) => {
  const load =
    state === "idle"
      ? staticSvgs[`../../../packages/static/icons/${name}.svg`]
      : stateSvgs[`../../../packages/static/states/${name}-${state}.svg`];
  if (!load) {
    throw new Error(`No static SVG for ${name}`);
  }
  return load();
};

interface RegistryItem {
  registryDependencies: string[];
  files: { content: string }[];
}

const fetchRegistryItem = async (name: string) => {
  const response = await fetch(`/r/${name}.json`);
  if (!response.ok) {
    throw new Error(`Registry item ${name} not found`);
  }
  return (await response.json()) as RegistryItem;
};

const IMPORT =
  /^import (?<type>type )?\{(?<names>[^}]*)\} from "(?<from>[^"]+)";\n/gmu;
const DIRECTIVE = '"use client";\n';

/** Joins modules that import each other into one, with their imports merged. */
const joinModules = (sources: string[]) => {
  const values = new Map<string, Set<string>>();
  const types = new Map<string, Set<string>>();
  for (const source of sources) {
    for (const { groups } of source.matchAll(IMPORT)) {
      const { from, names, type } = groups as Record<string, string>;
      // The modules being joined; `cn` stays an import.
      if (from.startsWith("@/") && from !== "@/lib/utils") continue;
      const imports = type ? types : values;
      const merged = imports.get(from) ?? new Set();
      for (const name of names.split(",")) {
        if (name.trim()) merged.add(name.trim());
      }
      imports.set(from, merged);
    }
  }
  const lines = [
    ...[...types].flatMap(([from, names]) => {
      // A value import already brings its type.
      const only = [...names].filter((name) => !values.get(from)?.has(name));
      return only.length > 0
        ? [`import type { ${only.join(", ")} } from "${from}";`]
        : [];
    }),
    ...[...values].map(
      ([from, names]) => `import { ${[...names].join(", ")} } from "${from}";`
    ),
  ];
  const bodies = sources.map((source) =>
    source.replace(DIRECTIVE, "").replaceAll(IMPORT, "").trim()
  );
  return `${DIRECTIVE}\n${lines.join("\n")}\n\n${bodies.join("\n\n")}\n`;
};

/** The icon's React component as one file, with what it shares with others. */
const fetchComponentSource = async (name: string) => {
  const item = await fetchRegistryItem(name);
  const shared = await Promise.all(
    item.registryDependencies.map((url) =>
      fetchRegistryItem(url.slice(url.lastIndexOf("/") + 1, -".json".length))
    )
  );
  return joinModules([
    ...shared.map(({ files }) =>
      files[0].content.replaceAll(/^export /gmu, "")
    ),
    item.files[0].content,
  ]);
};

const ROOT_TAG = /<svg\b[^>]*>/u;
const WIDTH_ATTR = /\swidth="[^"]*"/u;
const HEIGHT_ATTR = /\sheight="[^"]*"/u;
const STROKE_WIDTH_ATTR = /\sstroke-width="[^"]*"/u;

const customizeSvg = (raw: string, options: ExportOptions) => {
  const stroke = strokeAttribute(options);
  const root = (raw.match(ROOT_TAG) as RegExpMatchArray)[0]
    .replace(WIDTH_ATTR, ` width="${options.size}"`)
    .replace(HEIGHT_ATTR, ` height="${options.size}"`)
    .replace(STROKE_WIDTH_ATTR, ` stroke-width="${stroke}"`);
  const svg = raw.replace(ROOT_TAG, root);
  return options.color ? svg.replaceAll("currentColor", options.color) : svg;
};

const prop = (name: string, value: string | number | null, jsx = true) => {
  if (value === null) return "";
  if (typeof value === "string") return ` ${name}="${value}"`;
  return jsx ? ` ${name}={${value}}` : ` :${name}="${value}"`;
};

/** What Copy puts on the clipboard for a format. */
export const exportIcon = async (
  format: FormatId,
  options: ExportOptions
): Promise<string> => {
  const { name, size, color } = options;
  const stroke = strokeAttribute(options);
  const customStroke = stroke === DEFAULT_STROKE ? null : stroke;
  const shown = options.state === "idle" ? null : options.state;
  const pascal = kebabToPascalCase(name);
  const plain = `${pascal}Icon`;
  const capitalized = reactComponentName(name);

  switch (format) {
    case "svg": {
      return customizeSvg(await loadStaticSvg(name, options.state), options);
    }
    case "react": {
      return fetchComponentSource(name);
    }
    case "vue": {
      return `<script setup>
import { ${capitalized} } from "@heroicons-animated/vue";
</script>

<template>
  <${capitalized}${prop("size", size, false)}${prop("state", shown)}${prop("color", color)}${prop("stroke-width", customStroke, false)} />
</template>
`;
    }
    case "svelte": {
      return `<script>
  import { ${pascal} } from "@heroicons-animated/svelte";
</script>

<${pascal}${prop("size", size)}${prop("state", shown)}${prop("color", color)}${prop("strokeWidth", customStroke)} />
`;
    }
    case "solid": {
      return `import { ${capitalized} } from "@heroicons-animated/solid";

<${capitalized}${prop("size", size)}${prop("state", shown)}${prop("color", color)}${prop("strokeWidth", customStroke)} />
`;
    }
    case "angular": {
      return `import { ${plain} } from "@heroicons-animated/angular";

// Add ${plain} to your component's imports, then:
<ha-${name} [size]="${size}"${prop("state", shown)}${prop("color", color)}${customStroke === null ? "" : ` [strokeWidth]="${customStroke}"`} />
`;
    }
    case "preact": {
      return `import { ${plain} } from "@heroicons-animated/preact";

<${plain}${prop("size", size)}${prop("state", shown)}${color ? ` style={{ color: "${color}" }}` : ""} />
`;
    }
    case "astro": {
      return `---
import { ${plain} } from "@heroicons-animated/astro";
---

<${plain}${prop("size", size)}${prop("state", shown)}${prop("color", color)}${prop("strokeWidth", customStroke)} />
`;
    }
    case "react-native": {
      return `import { ${plain} } from "@heroicons-animated/react-native";

<${plain}${prop("size", size)}${prop("state", shown)}${prop("color", color)} />
`;
    }
    case "hono": {
      return `import { ${pascal} } from "@heroicons-animated/hono";

c.html(<${pascal}${prop("size", size)}${prop("state", shown)}${prop("color", color)}${prop("strokeWidth", customStroke)} />);
`;
    }
    case "vanilla": {
      return `<i data-heroicon="${name}"></i>

<script type="module">
  import { createIcons, icons${shown ? ", setIconState" : ""} } from "@heroicons-animated/core";

  createIcons({ icons });${
    shown
      ? `
  setIconState(document.querySelector('[data-heroicon="${name}"]'), "${shown}");`
      : ""
  }
</script>
`;
    }
    default: {
      throw new Error(`Unknown format ${format satisfies never}`);
    }
  }
};
