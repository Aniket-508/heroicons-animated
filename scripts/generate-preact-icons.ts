import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const reactDir = "packages/react/src/icons";
const preactDir = "packages/preact/src/icons";

const reactFiles = readdirSync(reactDir).filter((f) => f.endsWith(".tsx"));

const cleanMotionProps = (content: string): string => {
  let result = content;

  // Remove animate={...} (single and multi-line)
  result = result.replaceAll(/\s*animate=\{[^}]*\}/gu, "");
  result = result.replaceAll(/\s*animate=\{\{[\s\S]*?\}\}/gu, "");

  // Remove initial={...}
  result = result.replaceAll(/\s*initial=\{[^}]*\}/gu, "");
  result = result.replaceAll(/\s*initial=\{\{[\s\S]*?\}\}/gu, "");
  result = result.replaceAll(/\s*initial="[^"]*"/gu, "");

  // Remove variants={...} (multi-line with nested braces)
  result = result.replaceAll(/\s*variants=\{\{[\s\S]*?\}\}/gu, "");
  result = result.replaceAll(/\s*variants=\{[^}]*\}/gu, "");

  // Remove transition={...} (multi-line)
  result = result.replaceAll(/\s*transition=\{\{[\s\S]*?\}\}/gu, "");
  result = result.replaceAll(/\s*transition=\{[^}]*\}/gu, "");

  // Remove style={{...}}
  result = result.replaceAll(/\s*style=\{\{[\s\S]*?\}\}/gu, "");

  // Remove key={...} (including template literals)
  result = result.replaceAll(/\s*key=\{[^}]*\}/gu, "");
  result = result.replaceAll(/\s*key=\{`[^`]*`\}/gu, "");

  // Remove custom={...}
  result = result.replaceAll(/\s*custom=\{[^}]*\}/gu, "");

  // Remove d={window.path} (dynamic paths that reference variables)
  result = result.replaceAll(/\s*d=\{window\.path\}/gu, "");

  // Remove any remaining motion-specific props with template literals
  result = result.replaceAll(/\s*\w+=\{`[^`]*`\}/gu, "");

  return result;
};

let count = 0;
let errors = 0;

for (const file of reactFiles) {
  const content = readFileSync(path.join(reactDir, file), "utf-8");

  // Extract SVG content
  const svgMatch = content.match(
    /<(?:motion\.)?svg[^>]*>(?<inner>[\s\S]*?)<\/(?:motion\.)?svg>/u
  );
  if (!svgMatch?.groups) {
    errors += 1;
    continue;
  }

  let svgContent = svgMatch.groups.inner;

  // Remove motion.* tags
  svgContent = svgContent.replaceAll("<motion.", "<");
  svgContent = svgContent.replaceAll("</motion.", "</");

  // Clean motion props
  svgContent = cleanMotionProps(svgContent);

  // Clean up empty lines
  svgContent = svgContent.replaceAll(/\n\s*\n\s*\n/gu, "\n");

  // Get icon name
  const iconName = file.replace(".tsx", "");
  const componentName = `${iconName
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("")}Icon`;

  const preactContent = `import type { JSX } from "preact";
import { cn } from "@/lib/utils";

export interface ${componentName}Handle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ${componentName}Props extends JSX.HTMLAttributes<HTMLDivElement> {
  size?: number;
}

const ${componentName} = ({ className, size = 28, ...props }: ${componentName}Props) => {
  return (
    <div
      className={cn("heroicon-animated heroicon-animate-scale", className)}
      {...props}
    >
      <svg
        fill="none"
        height={size}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
        width={size}
        xmlns="http://www.w3.org/2000/svg"
      >
        ${svgContent}
      </svg>
    </div>
  );
};

${componentName}.displayName = "${componentName}";

export { ${componentName} };
`;

  writeFileSync(path.join(preactDir, file), preactContent);
  count += 1;
}

console.log(`Generated ${count} Preact icons, ${errors} errors`);
