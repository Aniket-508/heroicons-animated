export const cn = (...classes: unknown[]) =>
  classes.filter((value) => typeof value === "string" && value).join(" ");
