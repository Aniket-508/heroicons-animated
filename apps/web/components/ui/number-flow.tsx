import NumberFlowBase from "@number-flow/react";
import type { NumberFlowProps } from "@number-flow/react";
import { useSyncExternalStore } from "react";

// Nothing to subscribe to: the value only flips once, at hydration.
const subscribeNever = () => () => {};

/**
 * NumberFlow, mounted only in the browser. Its server render is a declarative
 * shadow root; when the client router swaps a page in, that root comes along
 * already attached, and NumberFlow's first update then fails to attach its
 * own ("Shadow root cannot be created on a host which already hosts a shadow
 * tree"). Until hydration this renders the formatted value as plain text in
 * the same span, so the page reads the same and keeps its size.
 */
const NumberFlow = ({
  className,
  format,
  locales,
  prefix = "",
  suffix = "",
  value,
  ...props
}: NumberFlowProps) => {
  const mounted = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  );

  if (!mounted) {
    const text = new Intl.NumberFormat(locales, format).format(Number(value));
    return <span className={className}>{`${prefix}${text}${suffix}`}</span>;
  }
  return (
    <NumberFlowBase
      className={className}
      format={format}
      locales={locales}
      prefix={prefix}
      suffix={suffix}
      value={value}
      {...props}
    />
  );
};

export { NumberFlow };
