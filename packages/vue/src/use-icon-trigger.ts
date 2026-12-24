import { watch } from "vue";
import type { Ref } from "vue";

import { attachTrigger } from "./icon-trigger";
import type { IconTrigger } from "./icon-trigger";

/** Plays an icon on its trigger, until `setControlled(true)` hands it to code. */
export const useIconTrigger = (
  root: Ref<HTMLElement | null>,
  trigger: () => IconTrigger,
  icon: { start: () => void; stop: () => void }
) => {
  let isControlled = false;

  watch(
    [root, trigger],
    ([element, chosen], _previous, onCleanup) => {
      if (element) {
        onCleanup(attachTrigger(element, chosen, icon, () => isControlled));
      }
    },
    { flush: "post", immediate: true }
  );

  return {
    setControlled: (value: boolean) => {
      isControlled = value;
    },
  };
};
