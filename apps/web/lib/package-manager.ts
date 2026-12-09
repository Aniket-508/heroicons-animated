import { useSyncExternalStore } from "react";

import { PACKAGE_MANAGER } from "@/constants";
import type { PackageManager } from "@/types/package-manager";

// Module-level store: every island on a page imports the same module instance,
// so the package manager picked in one island (the CLI block) applies to the
// copy actions of every other one without a shared React tree.
let current: PackageManager = PACKAGE_MANAGER.PNPM;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getSnapshot = () => current;

const setPackageManager = (packageManager: PackageManager) => {
  current = packageManager;
  for (const listener of listeners) {
    listener();
  }
};

const usePackageManager = () => {
  const packageManager = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getSnapshot
  );
  return { packageManager, setPackageManager };
};

export { usePackageManager };
