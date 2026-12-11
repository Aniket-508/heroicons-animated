import {
  ArrowPathIcon,
  CheckIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

import { IconSwap, IconSwapItem } from "@/components/ui/icon-swap";

const DEFAULT_LOADING_DELAY = 150;

type IconStatus = "idle" | "loading" | "done" | "error";

type IconStateProps = {
  children: React.ReactNode;
  status?: IconStatus;
  loadingDelay?: number;
};

const IconState = ({ children, status = "idle" }: IconStateProps) => {
  const [showLoading, setShowLoading] = useState(false);

  useEffect(() => {
    if (status === "loading") {
      const timeout = setTimeout(
        () => setShowLoading(true),
        DEFAULT_LOADING_DELAY
      );
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => setShowLoading(false), 0);

    return () => clearTimeout(timeout);
  }, [status]);

  const renderIcon = () => {
    if (status === "loading" && showLoading) {
      return <ArrowPathIcon aria-hidden="true" className="animate-spin" />;
    }

    if (status === "done") {
      return <CheckIcon aria-hidden="true" />;
    }

    if (status === "error") {
      return <XMarkIcon aria-hidden="true" />;
    }

    return children;
  };

  const key = status === "loading" && !showLoading ? "idle" : status;

  // The done and error marks take the button's text colour: white on a
  // primary button, where green or red would clash.
  return (
    <IconSwap>
      <IconSwapItem
        as={motion.span}
        className="flex items-center justify-center [&>svg]:size-4 [&>svg]:shrink-0"
        key={key}
      >
        {renderIcon()}
      </IconSwapItem>
    </IconSwap>
  );
};

export type { IconStateProps, IconStatus };
export { IconState };
