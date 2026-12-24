import { useEffect, useState } from "react";
import { Skeleton } from "skullet/react";

import { GithubIcon } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { LINK } from "@/constants";
import { ANALYTIC_EVENT, track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const GITHUB_API = "https://api.github.com/repos/Aniket-508/heroicons-animated";

/** A count as long as today's, for the skeleton to measure. */
const STARS_SAMPLE = 212;

interface GitHubRepoResponse {
  stargazers_count?: number;
}

const GithubStarsButton = () => {
  // Undefined while the request runs (a skeleton), null if it failed (a dash).
  const [stars, setStars] = useState<number | null>();

  useEffect(() => {
    let current = true;
    fetch(GITHUB_API, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "heroicons-animated",
      },
    })
      .then((response) =>
        response.ok
          ? (response.json() as Promise<GitHubRepoResponse>)
          : undefined
      )
      .then((data) => current && setStars(data?.stargazers_count ?? null))
      // Unreachable or rate-limited: the button stays, without a count.
      .catch(() => current && setStars(null));
    return () => {
      current = false;
    };
  }, []);

  return (
    <a
      aria-label={`Star on GitHub${typeof stars === "number" ? ` (${stars.toLocaleString("en-US")} stars)` : ""}`}
      className={cn(
        buttonVariants({ variant: "outline", size: "lg" }),
        "group/github-stars px-3"
      )}
      href={LINK.GITHUB}
      onClick={() => track(ANALYTIC_EVENT.HEADER_GITHUB)}
      rel="noopener noreferrer"
      target="_blank"
    >
      <GithubIcon aria-hidden="true" className="size-4" />
      {/* Skullet measures a sample count of the same length and draws its
          skeleton until the real one arrives, in a 28px slot (rem, not
          `ch`, so the web font's arrival doesn't change it). A failed
          request shows a dash. */}
      <Skeleton
        className="w-7 text-center font-mono text-sm tabular-nums"
        data={typeof stars === "number" ? stars : undefined}
        error={stars === null ? <span aria-hidden="true">–</span> : undefined}
        label="Loading star count"
        sample={STARS_SAMPLE}
      >
        {(count) => (
          <span aria-hidden="true">{count.toLocaleString("en-US")}</span>
        )}
      </Skeleton>
    </a>
  );
};

export { GithubStarsButton };
