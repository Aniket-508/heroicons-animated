#!/usr/bin/env node
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

import { TARGET, transform } from "./transform.js";
import type { Library } from "./transform.js";

const HELP = `Moves React icons to ${TARGET}.

Usage: heroicons-animated-codemod <paths...> [options]

Options:
  --write         Change the files. Without it, only say what would change.
  --from <name>   Move one library: lucide, heroicons or feather.
  -h, --help      Show this help.
`;

const SKIPPED = new Set(["build", "coverage", "dist", "node_modules", "out"]);
const LIBRARIES = new Set(["feather", "heroicons", "lucide"]);

const filesIn = (target: string): string[] => {
  if (!statSync(target).isDirectory()) {
    return [target];
  }
  return readdirSync(target, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(target, entry.name);
    if (entry.isDirectory()) {
      return SKIPPED.has(entry.name) || entry.name.startsWith(".")
        ? []
        : filesIn(file);
    }
    return entry.isFile() &&
      /\.[cm]?[jt]sx?$/u.test(entry.name) &&
      !/\.d\.[cm]?ts$/u.test(entry.name)
      ? [file]
      : [];
  });
};

const fail = (message: string): never => {
  console.error(message);
  process.exit(1);
};

const parse = () => {
  try {
    return parseArgs({
      allowPositionals: true,
      options: {
        from: { type: "string" },
        help: { short: "h", type: "boolean" },
        write: { type: "boolean" },
      },
    });
  } catch (error) {
    return fail(`${(error as Error).message}\n\n${HELP}`);
  }
};

const main = () => {
  const { positionals, values } = parse();
  if (values.help) {
    console.log(HELP);
    return;
  }
  if (positionals.length === 0) {
    fail(HELP);
  }
  if (values.from && !LIBRARIES.has(values.from)) {
    fail(`--from takes lucide, heroicons or feather, not "${values.from}".`);
  }

  let files = 0;
  let icons = 0;
  for (const target of positionals) {
    if (!statSync(target, { throwIfNoEntry: false })) {
      fail(`There is no file or folder at ${target}.`);
    }
    for (const file of filesIn(target)) {
      const before = readFileSync(file, "utf-8");
      const { code, migrated, review, skipped } = transform(
        before,
        file,
        values.from as Library | undefined
      );
      if (migrated.length === 0 && skipped.length === 0) {
        continue;
      }
      console.log(path.relative(process.cwd(), file) || file);
      for (const { from, to } of migrated) {
        console.log(`  ${from} -> ${to}`);
      }
      for (const { line, text } of skipped) {
        console.log(`  left    line ${line}: ${text}`);
      }
      for (const { line, text } of review) {
        console.log(`  review  line ${line}: ${text}`);
      }
      if (code !== before) {
        files += 1;
        icons += migrated.length;
        if (values.write) {
          writeFileSync(file, code);
        }
      }
    }
  }

  const total = `${icons} icon ${icons === 1 ? "import" : "imports"} in ${files} ${files === 1 ? "file" : "files"}`;
  if (values.write) {
    console.log(`\nMoved ${total}.`);
    if (files > 0) {
      console.log(`Now install the icons: npm i ${TARGET} motion`);
    }
  } else {
    console.log(
      `\nWould move ${total}. Run again with --write to change them.`
    );
  }
};

main();
