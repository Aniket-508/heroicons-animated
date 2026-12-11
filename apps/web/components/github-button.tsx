import { useEffect, useState } from "react";

import { GithubIcon, GithubStarIcon } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { LINK } from "@/constants";
import { cn } from "@/lib/utils";

const GITHUB_API = "https://api.github.com/repos/Aniket-508/heroicons-animated";

interface GitHubRepoResponse {
  stargazers_count?: number;
}

const GithubStarsButton = () => {
  // Undefined while the request runs, null if it failed: a dash for both.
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
      rel="noopener noreferrer"
      target="_blank"
    >
      <GithubIcon aria-hidden="true" className="size-4" />
      {/* A dash until the count arrives (or if it can't), in a slot sized in
          rem, not `ch`: `ch` follows the font, so the slot would change
          width when the web font replaces the fallback. 28px holds three
          digits. */}
      <span
        aria-hidden="true"
        className="w-7 text-center font-mono text-sm tracking-[-0.4px] tabular-nums"
      >
        {typeof stars === "number" ? stars.toLocaleString("en-US") : "–"}
      </span>
      <GithubStarIcon />
    </a>
  );
};

export { GithubStarsButton };
