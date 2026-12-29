import { HomeIcon } from "@heroicons-animated/react";
import type { HomeIconHandle } from "@heroicons-animated/react";
import { useRef } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

const NotFound = () => {
  const homeRef = useRef<HomeIconHandle>(null);

  return (
    <div
      className="not-prose view-container flex min-h-[calc(100vh-var(--header-height))] flex-col items-center justify-center py-16"
      data-site-page
    >
      <Empty>
        <EmptyHeader>
          <EmptyTitle className="font-mono text-8xl">404</EmptyTitle>
          <EmptyDescription>
            The page you&apos;re looking for might have been moved or
            doesn&apos;t exist.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <a
            className={buttonVariants({ size: "lg" })}
            href="/"
            onMouseEnter={() => homeRef.current?.startAnimation()}
            onMouseLeave={() => homeRef.current?.stopAnimation()}
          >
            <HomeIcon ref={homeRef} size={14} />
            Go Home
          </a>
        </EmptyContent>
      </Empty>
    </div>
  );
};

export { NotFound };
