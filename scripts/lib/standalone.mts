/**
 * Writes an icon spec as one standalone React component that animates with
 * Motion for React, in the style the hand-written icons had: variants as
 * constants, `useAnimation` controls, the hover program as `controls.start`
 * calls. It's what the shadcn registry installs: one file, needing only
 * `motion` and the project's `cn`, readable and editable.
 */
import { format } from "oxfmt";

import formatConfig from "../../oxfmt.config.mts";
import type {
  IconSpec,
  MotionValue,
  SpecNode,
  StartCall,
  Step,
} from "../../packages/shared/src/spec";
import { reactName } from "./gen";

const { ignorePatterns: _ignored, ...formatOptions } = formatConfig;

/** `source` formatted as the repo formats `fileName`'s kind of file. */
export const formatAs = async (fileName: string, source: string) => {
  const { code: formatted, errors } = await format(
    fileName,
    source,
    formatOptions
  );
  if (errors.length > 0) {
    throw new Error(
      `${fileName}: generated code doesn't parse: ${JSON.stringify(errors)}`
    );
  }
  return formatted;
};

/** A value as code: JSON, but `Infinity` a number again. */
const code = (value: MotionValue | undefined) =>
  JSON.stringify(value).replaceAll('"Infinity"', "Infinity");

/** `stroke-width` → `strokeWidth`, `class` → `className`. */
const jsxName = (name: string) =>
  name === "class"
    ? "className"
    : name.replaceAll(/-(?<letter>[a-z])/gu, (_, letter: string) =>
        letter.toUpperCase()
      );

/** `clipPath` → `CLIP_PATH`. */
const constantCase = (name: string) =>
  name.replaceAll(/(?<letter>[A-Z])/gu, "_$<letter>").toUpperCase();

const ID = /:id(?<n>\d+):/gu;

/** Generates one icon's component source, formatted as the repo formats. */
export const standaloneIcon = (spec: IconSpec) => {
  const component = `${reactName(spec.name)}Icon`;
  const controlsName = new Map(
    spec.controls.map((id, index) => [
      id,
      index === 0 ? "controls" : `controls${index + 1}`,
    ])
  );
  const motionNodes: SpecNode[] = [];
  const collect = (node: SpecNode) => {
    if (node.motion) {
      motionNodes.push(node);
    }
    for (const child of node.children ?? []) {
      collect(child);
    }
  };
  collect(spec.svg);

  // Calls with a target per node pass each node its index as `custom`.
  const custom = new Map<string, number>();
  const calls = [...spec.start, ...spec.stop].flat();
  for (const controls of spec.controls) {
    if (calls.some((call) => call.controls === controls && "targets" in call)) {
      for (const node of motionNodes.filter(
        (item) => item.motion?.controls === controls
      )) {
        custom.set(node.id, custom.size);
      }
    }
  }

  const constants: string[] = [];
  const variantNames = new Map<string, string>();
  const variantsOf = (node: SpecNode) => {
    const json = code(node.motion?.variants);
    let name = variantNames.get(json);
    if (!name) {
      const base = `${constantCase(node.tag)}_VARIANTS`;
      const taken = [...variantNames.values()].filter(
        (used) => used === base || used.startsWith(`${base}_`)
      ).length;
      name = taken === 0 ? base : `${base}_${taken + 1}`;
      variantNames.set(json, name);
      constants.push(`const ${name}: Variants = ${json};`);
    }
    return name;
  };

  let usesTargets = false;
  const callCode = (call: StartCall, constant: string) => {
    const controls = controlsName.get(call.controls) ?? "controls";
    const transition =
      call.transition === undefined ? "" : `, ${code(call.transition)}`;
    if ("label" in call) {
      return `${controls}.start(${JSON.stringify(call.label)}${transition})`;
    }
    if ("target" in call) {
      return `${controls}.start(${code(call.target)}${transition})`;
    }
    usesTargets = true;
    const byIndex = [...custom.entries()]
      .toSorted(([, a], [, b]) => a - b)
      .map(([id]) => code(call.targets[id] ?? {}));
    constants.push(
      `const ${constant}: TargetAndTransition[] = [${byIndex.join(", ")}];`
    );
    return `${controls}.start((i: number) => ${constant}[i] ?? {}${transition})`;
  };

  /** A program as a function: one call returned, steps awaited in turn. */
  const program = (steps: Step[], label: string) => {
    const stepCode = steps.map((step, stepIndex) =>
      step.map((call, callIndex) =>
        callCode(
          call,
          `${label}_STEP_${stepIndex + 1}${step.length > 1 ? `_${callIndex + 1}` : ""}`
        )
      )
    );
    if (stepCode.length === 1 && stepCode[0]?.length === 1) {
      return `() => ${stepCode[0][0]}`;
    }
    const body = stepCode.map((step) =>
      step.length === 1
        ? `await ${step[0]};`
        : `await Promise.all([${step.join(", ")}]);`
    );
    return `async () => {\n${body.join("\n")}\n}`;
  };

  let usesId = false;
  const attrValue = (value: string) => {
    if (!value.includes(":id")) {
      return JSON.stringify(value);
    }
    usesId = true;
    // `${id}` is written into the generated template literal.
    // oxlint-disable-next-line no-template-curly-in-string
    return `{\`${value.replaceAll(ID, "${id}$<n>")}\`}`;
  };

  const element = (node: SpecNode, root: boolean): string => {
    const props = new Map<string, string>();
    for (const [name, value] of Object.entries(node.attrs)) {
      props.set(jsxName(name), attrValue(value));
    }
    if (root) {
      props.set("height", "{size}");
      props.set("width", "{size}");
    }
    const { motion } = node;
    if (motion) {
      const controls =
        motion.controls === undefined
          ? undefined
          : controlsName.get(motion.controls);
      if (controls) {
        props.set("animate", `{${controls}}`);
      } else if (motion.animate !== undefined) {
        props.set(
          "animate",
          typeof motion.animate === "string"
            ? JSON.stringify(motion.animate)
            : `{${code(motion.animate)}}`
        );
      }
      const index = custom.get(node.id);
      if (index !== undefined) {
        props.set("custom", `{${index}}`);
      }
      if (motion.initial !== undefined) {
        props.set(
          "initial",
          typeof motion.initial === "string"
            ? JSON.stringify(motion.initial)
            : `{${code(motion.initial)}}`
        );
      }
      if (motion.style) {
        props.set("style", `{${code(motion.style)}}`);
      }
      if (motion.transition) {
        props.set("transition", `{${code(motion.transition)}}`);
      }
      if (motion.variants) {
        props.set("variants", `{${variantsOf(node)}}`);
      }
    }
    const tag = motion ? `motion.${node.tag}` : node.tag;
    const written = [...props.entries()]
      .toSorted(([a], [b]) => a.localeCompare(b))
      .map(([name, value]) => `${name}=${value}`)
      .join(" ");
    const children = (node.children ?? []).map((child) =>
      element(child, false)
    );
    return children.length === 0
      ? `<${tag} ${written} />`
      : `<${tag} ${written}>${children.join("\n")}</${tag}>`;
  };

  // Programs first: they declare the per-node target constants they use.
  const start = program(spec.start, "START");
  const stop = program(spec.stop, "STOP");
  const svg = element(spec.svg, true);

  const reactImports = [
    "forwardRef",
    "useCallback",
    ...(usesId ? ["useId"] : []),
    "useImperativeHandle",
    "useRef",
  ];
  const motionTypes = [
    ...(usesTargets ? ["TargetAndTransition"] : []),
    ...(variantNames.size > 0 ? ["Variants"] : []),
  ];
  const controlsDeps = [...controlsName.values()].join(", ");

  const source = `"use client";

${motionTypes.length > 0 ? `import type { ${motionTypes.join(", ")} } from "motion/react";` : ""}
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes, MouseEvent } from "react";
import { ${reactImports.join(", ")} } from "react";

import { cn } from "@/lib/utils";

export interface ${component}Handle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface ${component}Props extends HTMLAttributes<HTMLDivElement> {
  size?: number;
}

${constants.join("\n\n")}

const ${component} = forwardRef<${component}Handle, ${component}Props>(
  ({ onMouseEnter, onMouseLeave, className, size = ${spec.size}, ...props }, ref) => {
    ${[
      ...[...controlsName.values()].map(
        (name) => `const ${name} = useAnimation();`
      ),
      ...(usesId ? ["const id = useId();"] : []),
      "const isControlledRef = useRef(false);",
    ].join("\n")}

    const startAnimation = useCallback(${start}, [${controlsDeps}]);
    const stopAnimation = useCallback(${stop}, [${controlsDeps}]);

    useImperativeHandle(ref, () => {
      isControlledRef.current = true;

      return { startAnimation, stopAnimation };
    });

    const handleMouseEnter = useCallback(
      (e: MouseEvent<HTMLDivElement>) => {
        if (isControlledRef.current) {
          onMouseEnter?.(e);
        } else {
          startAnimation();
        }
      },
      [onMouseEnter, startAnimation]
    );

    const handleMouseLeave = useCallback(
      (e: MouseEvent<HTMLDivElement>) => {
        if (isControlledRef.current) {
          onMouseLeave?.(e);
        } else {
          stopAnimation();
        }
      },
      [onMouseLeave, stopAnimation]
    );

    return (
      <div
        className={cn(className)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        ${svg}
      </div>
    );
  }
);

${component}.displayName = "${component}";

export { ${component} };
`;

  return formatAs(`${spec.name}.tsx`, source);
};
