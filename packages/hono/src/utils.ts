export const mergeClassNames = (
  ...classes: (string | Promise<string> | undefined)[]
): string =>
  classes.filter((c): c is string => typeof c === "string").join(" ");
