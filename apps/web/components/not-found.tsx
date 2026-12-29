import { HomeIcon } from "@heroicons-animated/react";
import type { HomeIconHandle } from "@heroicons-animated/react";
import { useRef } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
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
          <h1 className="heading-page">Page not found</h1>
          <EmptyDescription>
            404. It might have moved, or never existed.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <a
            className={buttonVariants({ size: "lg" })}
            href="/"
            onMouseEnter={() => homeRef.current?.startAnimation()}
            onMouseLeave={() => homeRef.current?.stopAnimation()}
          >
            <HomeIcon ref={homeRef} size={16} />
            Go home
          </a>
        </EmptyContent>
      </Empty>
    </div>
  );
};

export { NotFound };
