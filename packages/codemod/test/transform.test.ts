import assert from "node:assert/strict";
import { test } from "node:test";

import { aliases, heroiconsAliases } from "../src/aliases";
import { components } from "../src/icons";
import { sizeOfClasses, targetOf, transform } from "../src/transform";

test("every alias names an icon, and none hides an icon's own name", () => {
  for (const [name, target] of Object.entries({
    ...aliases,
    ...heroiconsAliases,
  })) {
    assert.ok(components.includes(`${target}Icon`), `${name} -> ${target}`);
    assert.ok(!components.includes(`${name}Icon`), name);
  }
});

test("finds icons by each library's spellings", () => {
  assert.equal(targetOf("lucide", "Search"), "MagnifyingGlassIcon");
  assert.equal(targetOf("lucide", "SearchIcon"), "MagnifyingGlassIcon");
  assert.equal(targetOf("lucide", "LucideSearch"), "MagnifyingGlassIcon");
  assert.equal(targetOf("feather", "Heart"), "HeartIcon");
  assert.equal(
    targetOf("heroicons", "Square3Stack3DIcon"),
    "Square3Stack3dIcon"
  );
  assert.equal(targetOf("heroicons", "PlusSmallIcon"), "PlusIcon");
  assert.equal(targetOf("lucide", "createLucideIcon"), undefined);
  assert.equal(targetOf("lucide", "constructor"), undefined);
});

test("reads one size from Tailwind classes", () => {
  assert.equal(sizeOfClasses("size-6 text-red-500"), 24);
  assert.equal(sizeOfClasses("h-4 w-4"), 16);
  assert.equal(sizeOfClasses("size-3.5"), 14);
  assert.equal(sizeOfClasses("size-[18px]"), 18);
  assert.equal(sizeOfClasses("h-4 w-5"), undefined);
  assert.equal(sizeOfClasses("size-4 md:size-6"), undefined);
  assert.equal(sizeOfClasses("size-full"), undefined);
});

test("moves imports and keeps the names the file uses", () => {
  const { code, migrated, review, skipped } = transform(
    `import { Search, Github, Heart as Love, type LucideIcon } from 'lucide-react'

export const App = () => (
  <>
    <Search />
    <Love size="16" className="text-red-500" />
    <Search className="size-5" aria-label="Find" />
    <Github />
  </>
)
`,
    "app.tsx"
  );
  assert.equal(
    code,
    `import { Github, type LucideIcon } from 'lucide-react'
import { MagnifyingGlassIcon as Search, HeartIcon as Love } from '@heroicons-animated/react'

export const App = () => (
  <>
    <Search size={24} aria-hidden="true" />
    <Love aria-hidden="true" size={16} className="text-red-500" />
    <Search size={20} className="size-5" aria-label="Find" />
    <Github />
  </>
)
`
  );
  assert.equal(migrated.length, 2);
  assert.deepEqual(review, []);
  assert.deepEqual(skipped, [
    { line: 1, text: "No icon for Github from lucide-react" },
  ]);
});

test("joins the imports of several libraries and the existing one", () => {
  const { code } = transform(
    `import { Menu } from "lucide-react";
import { X } from "react-feather";
import { BellIcon } from "@heroicons-animated/react";
import { BeakerIcon } from "@heroicons/react/24/outline";
const a = 1;
`,
    "app.tsx"
  );
  assert.equal(
    code,
    `import { BellIcon, Bars3Icon as Menu, XMarkIcon as X, BeakerIcon } from "@heroicons-animated/react";
const a = 1;
`
  );
});

test("moves two imports into one without leaving a blank line", () => {
  assert.equal(
    transform(
      `import { Menu } from "lucide-react";
import { X } from "react-feather";
import a from "a";
`,
      "app.tsx"
    ).code,
    `import { Bars3Icon as Menu, XMarkIcon as X } from "@heroicons-animated/react";
import a from "a";
`
  );
});

test("asks for a look where it can't tell", () => {
  const { review } = transform(
    `import { BeakerIcon, HeartIcon } from "@heroicons/react/24/outline";
const items = [{ icon: BeakerIcon, BeakerIcon: 1 }];
const a = <HeartIcon />;
const b = <HeartIcon className={cn("size-4")} />;
const c = <HeartIcon className="size-4" strokeWidth={2} />;
const d = <HeartIcon {...props} />;
`,
    "app.tsx"
  );
  assert.deepEqual(
    review.map(({ line }) => line),
    [2, 3, 4, 5, 6]
  );
});

test("leaves other files and libraries alone", () => {
  for (const code of [
    'import { HeartIcon } from "@heroicons/react/24/solid";\n',
    'import type { Heart } from "lucide-react";\n',
    'import { Heart } from "./icons";\n',
  ]) {
    assert.equal(transform(code, "app.tsx").code, code);
  }
  const star = 'import * as Icons from "lucide-react";\n';
  assert.equal(transform(star, "app.tsx").code, star);
  assert.equal(transform(star, "app.tsx").skipped.length, 1);
  const lucide = 'import { Heart } from "lucide-react";\n';
  assert.equal(transform(lucide, "app.tsx", "heroicons").code, lucide);
});
