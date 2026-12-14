/**
 * Just enough of React to run an icon component once, outside a renderer:
 * hooks return what the component needs and the imperative handle is
 * attached straight away, as a commit would.
 */
interface Ref<T> {
  current: T;
}

export const forwardRef = <P, T>(
  render: (props: P, ref: Ref<T> | null) => unknown
) => ({ render });

export const useRef = <T>(initial: T): Ref<T> => ({ current: initial });

export const useCallback = <T>(fn: T) => fn;

export const useMemo = <T>(factory: () => T) => factory();

export const useEffect = () => null;

export const useImperativeHandle = <T>(ref: Ref<T> | null, init: () => T) => {
  if (ref) {
    ref.current = init();
  }
};

/**
 * An id the component needs unique per instance (a clip path's) comes out as
 * `:id0:`, `:id1:`...: a placeholder each renderer fills in per instance.
 */
let ids = 0;
export const resetIds = () => {
  ids = 0;
};
export const useId = () => {
  const id = `:id${ids}:`;
  ids += 1;
  return id;
};

export const Fragment = Symbol.for("react.fragment");

export default {
  forwardRef,
  Fragment,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
};
