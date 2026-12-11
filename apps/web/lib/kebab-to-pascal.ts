export const kebabToPascalCase = (value: string): string =>
  value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

/**
 * Export names differ between the packages: React, Vue and Solid capitalize
 * the `3d`/`2x2` segments (`Square3Stack3DIcon`), the others keep them as
 * written (`Square3Stack3dIcon`), and Svelte, Hono and core drop the `Icon`
 * suffix (`Beaker`).
 */
export const capitalizedPascal = (name: string) =>
  name
    .split("-")
    .map((part) => {
      if (part === "3d") return "3D";
      if (part === "2x2") return "2X2";
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join("");

/** The export name `@heroicons-animated/react` uses for an icon. */
export const reactComponentName = (name: string) =>
  `${capitalizedPascal(name)}Icon`;
