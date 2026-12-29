import ts from "typescript";

import { aliases, heroiconsAliases } from "./aliases.js";
import { components } from "./icons.js";

export type Library = "feather" | "heroicons" | "lucide";

export const TARGET = "@heroicons-animated/react";

const LIBRARIES = new Map<string, Library>([
  ["@heroicons/react/24/outline", "heroicons"],
  ["lucide-react", "lucide"],
  ["react-feather", "feather"],
]);

const byLowerCase = new Map(
  components.map((component) => [component.toLowerCase(), component])
);

export interface Note {
  line: number;
  text: string;
}

export interface Result {
  code: string;
  /** Each icon that moved: its name before and after. */
  migrated: { from: string; to: string }[];
  /** Imports left as they were. */
  skipped: Note[];
  /** Uses that work but may look or behave differently. */
  review: Note[];
}

interface Edit {
  start: number;
  end: number;
  text: string;
}

/** The component that replaces an icon, if there is one. */
export const targetOf = (
  library: Library,
  imported: string
): string | undefined => {
  let name = imported.replace(/Icon$/u, "");
  if (library === "lucide") {
    name = name.replace(/^Lucide(?=[A-Z])/u, "");
  }
  const table = library === "heroicons" ? heroiconsAliases : aliases;
  const alias = Object.hasOwn(table, name) ? table[name] : name;
  return byLowerCase.get(`${alias}Icon`.toLowerCase());
};

// What the icons of the other libraries take and these don't.
const UNSUPPORTED = new Set([
  "absoluteStrokeWidth",
  "color",
  "fill",
  "height",
  "stroke",
  "strokeLinecap",
  "strokeLinejoin",
  "strokeWidth",
  "title",
  "titleId",
  "viewBox",
  "width",
]);

const toPixels = (value: string): number | undefined => {
  const pixels = /^\[(?<size>\d+(?:\.\d+)?)px\]$/u.exec(value)?.groups?.size;
  if (pixels) {
    return Number(pixels);
  }
  return /^\d+(?:\.5)?$/u.test(value) ? Number(value) * 4 : undefined;
};

/** The size Tailwind classes give, in pixels, if they give exactly one. */
export const sizeOfClasses = (classes: string): number | undefined => {
  const sizes: Record<"h" | "size" | "w", string[]> = {
    h: [],
    size: [],
    w: [],
  };
  for (const name of classes.split(/\s+/u)) {
    const match = /^(?<variant>.*:)?(?<axis>size|h|w)-(?<value>.+)$/u.exec(
      name
    );
    if (match?.groups) {
      if (match.groups.variant) {
        return undefined;
      }
      sizes[match.groups.axis as keyof typeof sizes].push(
        match.groups.value ?? ""
      );
    }
  }
  const { h, size, w } = sizes;
  if (size.length === 1 && h.length === 0 && w.length === 0) {
    return toPixels(size[0] ?? "");
  }
  if (size.length === 0 && h.length === 1 && w.length === 1 && h[0] === w[0]) {
    return toPixels(h[0] ?? "");
  }
  return undefined;
};

const literalOf = (attribute: ts.JsxAttribute): string | undefined => {
  const value = attribute.initializer;
  if (value && ts.isStringLiteral(value)) {
    return value.text;
  }
  if (
    value &&
    ts.isJsxExpression(value) &&
    value.expression &&
    ts.isStringLiteralLike(value.expression)
  ) {
    return value.expression.text;
  }
  return undefined;
};

/** Whether an identifier reads the variable, rather than naming something. */
const isReference = (node: ts.Identifier): boolean => {
  const { parent } = node;
  if (
    ts.isImportSpecifier(parent) ||
    ts.isJsxOpeningLikeElement(parent) ||
    ts.isJsxClosingElement(parent) ||
    ts.isJsxAttribute(parent)
  ) {
    return false;
  }
  if (ts.isPropertyAccessExpression(parent)) {
    return parent.name !== node;
  }
  if (ts.isPropertyAssignment(parent)) {
    return parent.name !== node;
  }
  return !(
    ts.isTypeElement(parent) ||
    ts.isTypeReferenceNode(parent) ||
    ts.isTypeQueryNode(parent)
  );
};

const scriptKind = (file: string): ts.ScriptKind =>
  /\.[cm]?ts$/u.test(file) ? ts.ScriptKind.TS : ts.ScriptKind.TSX;

/** What a statement imports, if it imports values; bindings only if all named. */
const importOf = (statement: ts.Statement) => {
  if (
    !ts.isImportDeclaration(statement) ||
    !ts.isStringLiteral(statement.moduleSpecifier) ||
    statement.importClause?.isTypeOnly
  ) {
    return;
  }
  const { importClause, moduleSpecifier } = statement;
  const named = importClause?.namedBindings;
  return {
    bindings:
      !importClause?.name && named && ts.isNamedImports(named)
        ? named
        : undefined,
    module: moduleSpecifier.text,
    specifier: moduleSpecifier,
  };
};

/**
 * Moves a file's icons to Heroicons Animated. Icons keep the name the file
 * gives them, so only imports and the props of their JSX change.
 */
export const transform = (
  code: string,
  file: string,
  from?: Library
): Result => {
  const source = ts.createSourceFile(
    file,
    code,
    ts.ScriptTarget.Latest,
    true,
    scriptKind(file)
  );
  const lineOf = (node: ts.Node) =>
    source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;

  const edits: Edit[] = [];
  const migrated: Result["migrated"] = [];
  const review: Note[] = [];
  const skipped: Note[] = [];
  const locals = new Map<string, Library>();
  const added: string[] = [];
  let firstMoved:
    | { index: number; quote: string; semicolon: string }
    | undefined;
  let existing: ts.NamedImports | undefined;

  /** Notes which icons of an import move, and returns what stays in it. */
  const takeIcons = (
    bindings: ts.NamedImports,
    library: Library,
    module: string
  ): string[] =>
    bindings.elements.flatMap((element) => {
      const imported = (element.propertyName ?? element.name).text;
      const local = element.name.text;
      if (element.isTypeOnly) {
        return [element.getText(source)];
      }
      const target = targetOf(library, imported);
      if (target) {
        locals.set(local, library);
        migrated.push({ from: imported, to: target });
        added.push(target === local ? target : `${target} as ${local}`);
        return [];
      }
      skipped.push({
        line: lineOf(element),
        text: `No icon for ${imported} from ${module}`,
      });
      return [element.getText(source)];
    });

  /** Imports the icons that moved, where the first of them was imported. */
  const placeIcons = (origin: NonNullable<typeof firstMoved>) => {
    const first = edits[origin.index] as Edit;
    if (existing) {
      const present = new Set(
        existing.elements.map((element) => element.getText(source))
      );
      const names = [...present, ...added.filter((name) => !present.has(name))];
      edits.push({
        end: existing.getEnd(),
        start: existing.getStart(source),
        text: `{ ${names.join(", ")} }`,
      });
      if (!first.text) {
        first.end += /^\r?\n/u.exec(code.slice(first.end))?.[0].length ?? 0;
      }
    } else {
      const { quote, semicolon } = origin;
      const line = `import { ${added.join(", ")} } from ${quote}${TARGET}${quote}${semicolon}`;
      first.text = first.text ? `${first.text}\n${line}` : line;
    }
  };

  for (const statement of source.statements) {
    const found = importOf(statement);
    if (!found) {
      continue;
    }
    const { bindings, module } = found;
    if (module === TARGET) {
      existing ??= bindings;
    }
    const library = LIBRARIES.get(module);
    if (!library || (from && library !== from)) {
      continue;
    }
    if (!bindings) {
      skipped.push({
        line: lineOf(statement),
        text: `Only named imports can move: ${statement.getText(source)}`,
      });
      continue;
    }

    const kept = takeIcons(bindings, library, module);
    if (kept.length === bindings.elements.length) {
      continue;
    }

    const text = statement.getText(source);
    const specifier = found.specifier.getText(source);
    const quote = specifier[0] ?? '"';
    const semicolon = text.endsWith(";") ? ";" : "";
    const start = statement.getStart(source);
    firstMoved ??= { index: edits.length, quote, semicolon };
    let end = statement.getEnd();
    if (kept.length === 0 && firstMoved.index !== edits.length) {
      end += /^\r?\n/u.exec(code.slice(end))?.[0].length ?? 0;
    }
    edits.push({
      end,
      start,
      text: kept.length
        ? `import { ${kept.join(", ")} } from ${specifier}${semicolon}`
        : "",
    });
  }

  if (!firstMoved) {
    return { code, migrated, review, skipped };
  }

  placeIcons(firstMoved);

  const visitElement = (
    element: ts.JsxOpeningLikeElement,
    name: string,
    library: Library
  ) => {
    const line = lineOf(element);
    const props = element.attributes.properties;
    const attributes = new Map(
      props
        .filter((prop) => ts.isJsxAttribute(prop))
        .map((prop) => [prop.name.getText(source), prop])
    );
    const insert: string[] = [];
    const isSpread = props.some((prop) => ts.isJsxSpreadAttribute(prop));

    const size = attributes.get("size");
    const className = attributes.get("className");
    if (size) {
      const text = literalOf(size);
      if (text !== undefined && size.initializer) {
        const pixels = /^(?<size>\d+(?:\.\d+)?)(?:px)?$/u.exec(text)?.groups
          ?.size;
        if (pixels) {
          edits.push({
            end: size.initializer.getEnd(),
            start: size.initializer.getStart(source),
            text: `{${pixels}}`,
          });
        } else {
          review.push({
            line,
            text: `<${name}> has size "${text}": size takes a number of pixels`,
          });
        }
      }
    } else if (isSpread) {
      review.push({ line, text: `<${name}> spreads props: check its size` });
    } else {
      const classes = className ? literalOf(className) : "";
      const pixels = classes === undefined ? undefined : sizeOfClasses(classes);
      const isSized =
        classes === undefined || /(?:^|[\s:])(?:size|h|w)-/u.test(classes);
      if (pixels !== undefined) {
        insert.push(`size={${pixels}}`);
      } else if (isSized || library === "heroicons") {
        review.push({
          line,
          text: `<${name}> has no size the codemod can read: set size in pixels`,
        });
      } else {
        // The default size of lucide-react and react-feather; here it's 28.
        insert.push("size={24}");
      }
    }

    // The other icons hide themselves from screen readers unless named.
    if (
      library !== "feather" &&
      !isSpread &&
      ![...attributes.keys()].some(
        (key) => key.startsWith("aria-") || key === "role" || key === "title"
      )
    ) {
      insert.push('aria-hidden="true"');
    }

    const unsupported = [...attributes.keys()].filter((key) =>
      UNSUPPORTED.has(key)
    );
    if (unsupported.length) {
      review.push({
        line,
        text: `<${name}> has props these icons don't take: ${unsupported.join(", ")}`,
      });
    }
    if (insert.length) {
      const position = element.tagName.getEnd();
      edits.push({
        end: position,
        start: position,
        text: ` ${insert.join(" ")}`,
      });
    }
  };

  const visit = (node: ts.Node): void => {
    if (ts.isJsxOpeningLikeElement(node) && ts.isIdentifier(node.tagName)) {
      const library = locals.get(node.tagName.text);
      if (library) {
        visitElement(node, node.tagName.text, library);
      }
    } else if (
      ts.isIdentifier(node) &&
      locals.has(node.text) &&
      isReference(node)
    ) {
      review.push({
        line: lineOf(node),
        text: `${node.text} is passed as a value: check the size and props where it's rendered`,
      });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);

  let output = code;
  for (const { end, start, text } of edits.toSorted(
    (a, b) => b.start - a.start
  )) {
    output = output.slice(0, start) + text + output.slice(end);
  }
  return { code: output, migrated, review, skipped };
};
