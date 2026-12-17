// Social proof under the hero: what the library holds, and how many people
// use it, read live from GitHub and npm.
import { ICONS } from "@heroicons-animated/catalog";
import { useEffect, useState } from "react";

import { VercelLogo } from "@/components/icons";
import { NumberFlow } from "@/components/ui/number-flow";
import { FRAMEWORKS, LINK, PRO } from "@/constants";
import { cn } from "@/lib/utils";

const GITHUB_API = "https://api.github.com/repos/Aniket-508/heroicons-animated";
const NPM_API =
  "https://api.npmjs.org/downloads/point/last-month/@heroicons-animated/react";

/** Undefined while loading, null when the service didn't answer. */
type Count = number | null | undefined;

const fetchCount = async (
  url: string,
  read: (data: Record<string, unknown>) => unknown
): Promise<number | null> => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return null;
    }
    const value = read((await response.json()) as Record<string, unknown>);
    return typeof value === "number" ? value : null;
  } catch {
    return null;
  }
};

const Stat = ({
  value,
  label,
  href,
}: {
  value: Count;
  label: string;
  href?: string;
}) => {
  const body = (
    <>
      {/* Four characters reserved ("2.7K"), so the row never moves as the
          live counts arrive. */}
      <span className="flex h-10 min-w-[4ch] items-center font-mono text-3xl tabular-nums">
        {value === null ? (
          <span className="text-muted-foreground">–</span>
        ) : (
          <NumberFlow
            format={{ maximumFractionDigits: 1, notation: "compact" }}
            locales="en-US"
            value={value ?? 0}
          />
        )}
      </span>
      <span className="text-muted-foreground font-sans text-sm">{label}</span>
    </>
  );

  const className =
    "flex flex-col items-center gap-1 rounded-2xl px-4 py-5 text-center";

  return href ? (
    <a
      className={cn(className, "hover:bg-muted/60 transition-colors")}
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
};

const Proof = () => {
  const [stars, setStars] = useState<Count>();
  const [downloads, setDownloads] = useState<Count>();

  useEffect(() => {
    let current = true;
    // fetchCount answers null on any failure, so this never rejects.
    const load = async () => {
      const [starCount, downloadCount] = await Promise.all([
        fetchCount(GITHUB_API, (data) => data.stargazers_count),
        fetchCount(NPM_API, (data) => data.downloads),
      ]);
      if (current) {
        setStars(starCount);
        setDownloads(downloadCount);
      }
    };
    load();
    return () => {
      current = false;
    };
  }, []);

  return (
    <section className="view-container">
      <div className="bg-secondary/60 rounded-3xl p-1.5">
        <div className="bg-card shadow-raised grid grid-cols-2 gap-1 rounded-2xl p-1 sm:grid-cols-3 lg:grid-cols-5">
          <Stat label="free animated icons" value={ICONS.length} />
          <Stat label="icons with Pro" value={PRO.ICONS} />
          <Stat label="frameworks" value={FRAMEWORKS.length} />
          <Stat href={LINK.GITHUB} label="GitHub stars" value={stars} />
          <Stat
            href="https://www.npmjs.com/package/@heroicons-animated/react"
            label="npm downloads a month"
            value={downloads}
          />
        </div>
        <a
          className="text-muted-foreground hover:text-foreground flex items-center justify-center gap-2 px-4 pt-2.5 pb-1.5 text-center font-sans text-xs transition-colors"
          href={LINK.VERCEL_OSS}
          rel="noopener noreferrer"
          target="_blank"
        >
          <VercelLogo className="size-3" />
          Part of the Vercel Open Source Program
        </a>
      </div>
    </section>
  );
};

export { Proof };
