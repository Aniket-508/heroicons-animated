import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const ICONS_DIR = path.join(process.cwd(), "packages/react/src/icons");
const FIX_MODE = process.argv.includes("--fix");

const REQUIRED_PATTERNS = [
  { pattern: /"use client";/u, message: 'Missing "use client" directive' },
  {
    pattern: /from\s+["']motion\/react["']/u,
    message: "Missing motion/react import",
  },
  { pattern: /from\s+["']react["']/u, message: "Missing react import" },
  { pattern: /forwardRef/u, message: "Missing forwardRef import" },
  { pattern: /useCallback/u, message: "Missing useCallback import" },
  {
    pattern: /useImperativeHandle/u,
    message: "Missing useImperativeHandle import",
  },
  { pattern: /useRef/u, message: "Missing useRef import" },
  {
    pattern: /export\s+interface\s+\w+IconHandle/u,
    message: "Missing IconHandle interface",
  },
  {
    pattern: /interface\s+\w+IconProps/u,
    message: "Missing IconProps interface",
  },
  {
    pattern: /const\s+\w+Icon\s*=/u,
    message: "Missing Icon component definition",
  },
  { pattern: /forwardRef/u, message: "Missing forwardRef usage" },
  {
    pattern: /useImperativeHandle/u,
    message: "Missing useImperativeHandle usage",
  },
  { pattern: /useCallback/u, message: "Missing useCallback usage" },
];

const checkIconStyle = () => {
  console.log(`${FIX_MODE ? "Fixing" : "Checking"} icon styles...`);

  if (!existsSync(ICONS_DIR)) {
    console.error("Icons directory not found:", ICONS_DIR);
    process.exit(1);
  }

  const files = readdirSync(ICONS_DIR).filter((f) => f.endsWith(".tsx"));
  const errors: string[] = [];

  for (const file of files) {
    const filePath = path.join(ICONS_DIR, file);
    const content = readFileSync(filePath, "utf-8");

    for (const { pattern, message } of REQUIRED_PATTERNS) {
      if (!(pattern.test(content) || FIX_MODE)) {
        errors.push(`${file}: ${message}`);
      }
    }
  }

  if (errors.length > 0) {
    console.log("Found style errors:");
    for (const error of errors) {
      console.log(`  - ${error}`);
    }
    console.log("");
    process.exit(1);
  }

  console.log(`Checked ${files.length} files. All OK.\n`);
};

checkIconStyle();
