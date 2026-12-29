// The icons are written as Framer Motion variants, shared with the React
// package; Motion's `animate` plays them as they are (see ./motion). These pick
// one named variant's values and its transition for an element.

type Target = Record<string, unknown> & { transition?: object };
/** Variants as the icons declare them; `custom` is whatever the icon passes. */
type Variants<C> = Record<string, object | ((custom: C) => object)>;

const variantOf = <C>(variants: Variants<C>, name: string, custom?: C) => {
  const variant = variants[name];
  return (typeof variant === "function" ? variant(custom as C) : variant) as
    | Target
    | undefined;
};

/** One variant's values, without its transition. */
const resolveValues = <C>(
  variants: Variants<C>,
  name: string,
  custom?: C
): Record<string, unknown> => {
  const { transition: _transition, ...values } =
    variantOf(variants, name, custom) ?? {};
  return values;
};

/** One variant's transition: its own, else `fallback`. */
const resolveTransition = <C>(
  variants: Variants<C>,
  name: string,
  custom?: C,
  fallback?: object
): Record<string, unknown> =>
  (variantOf(variants, name, custom)?.transition ?? fallback ?? {}) as Record<
    string,
    unknown
  >;

export { resolveTransition, resolveValues };
