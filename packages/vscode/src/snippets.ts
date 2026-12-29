export const FRAMEWORKS = [
  "react",
  "vue",
  "svelte",
  "solid",
  "preact",
  "qwik",
  "astro",
  "hono",
  "react-native",
  "blade",
  "erb",
  "razor",
  "svg",
] as const;

export type Framework = (typeof FRAMEWORKS)[number];

export interface PickedIcon {
  name: string;
  body: string;
}

export interface Snippet {
  text: string;
  /** What the text needs imported, for the frameworks that import. */
  statement?: string;
}

const pascal = (name: string) =>
  name
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

const LANGUAGES: Record<string, Framework> = {
  astro: "astro",
  aspnetcorerazor: "razor",
  blade: "blade",
  erb: "erb",
  razor: "razor",
  svelte: "svelte",
  vue: "vue",
};

const JSX_LANGUAGES = new Set([
  "javascript",
  "javascriptreact",
  "typescript",
  "typescriptreact",
]);

const JSX_FRAMEWORKS: readonly Framework[] = [
  "react",
  "react-native",
  "solid",
  "preact",
  "qwik",
  "hono",
];

/** The framework of a file, from its language and the packages it can use. */
export const frameworkOf = (
  languageId: string,
  dependencies: readonly string[]
): Framework => {
  if (JSX_LANGUAGES.has(languageId)) {
    return (
      JSX_FRAMEWORKS.find((name) =>
        dependencies.includes(`@heroicons-animated/${name}`)
      ) ?? "react"
    );
  }
  return LANGUAGES[languageId] ?? "svg";
};

export const snippetOf = (
  { body, name }: PickedIcon,
  framework: Framework
): Snippet => {
  switch (framework) {
    case "blade": {
      return { text: `<x-heroicon name="${name}" />` };
    }
    case "erb": {
      return { text: `<%= heroicon "${name}" %>` };
    }
    case "razor": {
      return { text: `<Heroicon Icon="Heroicons.${pascal(name)}" />` };
    }
    case "svg": {
      return {
        text: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="heroicon heroicon-${name}">${body}</svg>`,
      };
    }
    default: {
      // These two packages name their icons without the suffix.
      const hasSuffix = framework !== "svelte" && framework !== "hono";
      const component = `${pascal(name)}${hasSuffix ? "Icon" : ""}`;
      return {
        statement: `import { ${component} } from "@heroicons-animated/${framework}";`,
        text: `<${component} />`,
      };
    }
  }
};

export interface Insertion {
  offset: number;
  text: string;
}

const BLOCKS: Partial<Record<Framework, { find: RegExp; empty: string[] }>> = {
  astro: { empty: ["---\n", "\n---\n\n"], find: /^---[^\S\n]*\n/u },
  svelte: {
    empty: ["<script>\n  ", "\n</script>\n\n"],
    find: /<script(?![^>]*\b(?:module|context)\b)[^>]*>[^\S\n]*\n/u,
  },
  vue: {
    empty: ["<script setup>\n", "\n</script>\n\n"],
    find: /<script\b[^>]*\bsetup\b[^>]*>[^\S\n]*\n/u,
  },
};

/** Where to add an import to a file, or nothing if it's already there. */
export const importInsertion = (
  code: string,
  framework: Framework,
  statement: string
): Insertion | undefined => {
  const parts = /^import \{ (?<name>\w+) \} from "(?<module>[^"]+)";$/u.exec(
    statement
  )?.groups;
  const present = new RegExp(
    String.raw`import\s*\{[^}]*\b${parts?.name}\b[^}]*\}\s*from\s*["']${parts?.module}["']`,
    "u"
  );
  if (present.test(code)) {
    return undefined;
  }

  const block = BLOCKS[framework];
  if (block) {
    const found = block.find.exec(code);
    if (!found) {
      return { offset: 0, text: block.empty.join(statement) };
    }
    const indent = framework === "svelte" ? "  " : "";
    return {
      offset: found.index + found[0].length,
      text: `${indent}${statement}\n`,
    };
  }

  // After "use client" and the like, which have to come first.
  const directives =
    /^(?:\s*(?:"use [^"]+"|'use [^']+');?[^\S\n]*(?:\n|$))*/u.exec(code)?.[0] ??
    "";
  return { offset: directives.length, text: `${statement}\n` };
};
