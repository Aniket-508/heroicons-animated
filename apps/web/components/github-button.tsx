import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";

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
      <GitHubLogoIcon aria-hidden="true" className="size-4" />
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
      <svg
        aria-hidden="true"
        className="text-neutral-400 transition-colors duration-100 group-hover/github-stars:text-[#e3b341]"
        fill="none"
        height={13}
        viewBox="0 0 13 13"
        width={13}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          clipRule="evenodd"
          d="M6.45803 2.89654e-06C6.6061 0.000101587 6.75082 0.0440267 6.87397 0.126243C6.99712 0.208458 7.09317 0.325286 7.15003 0.462003L8.56003 3.855L12.224 4.148C12.3717 4.15988 12.5125 4.2152 12.6287 4.30699C12.7449 4.39878 12.8314 4.52293 12.8772 4.66379C12.923 4.80464 12.926 4.9559 12.8859 5.09849C12.8459 5.24108 12.7645 5.36861 12.652 5.465L9.86103 7.855L10.714 11.43C10.7483 11.574 10.7392 11.725 10.6878 11.8638C10.6364 12.0027 10.5451 12.1233 10.4253 12.2103C10.3056 12.2973 10.1627 12.347 10.0148 12.353C9.86685 12.359 9.72045 12.3211 9.59403 12.244L6.45603 10.33L3.32103 12.245C3.19461 12.3221 3.04821 12.36 2.90027 12.354C2.75234 12.348 2.60949 12.2983 2.48972 12.2113C2.36996 12.1243 2.27864 12.0037 2.22726 11.8649C2.17589 11.726 2.16676 11.575 2.20103 11.431L3.05303 7.857L0.263028 5.467C0.150277 5.37074 0.0685828 5.24323 0.028266 5.10056C-0.0120509 4.9579 -0.00918217 4.80648 0.0365099 4.66545C0.082202 4.52441 0.168667 4.40008 0.284984 4.30816C0.401301 4.21624 0.54225 4.16086 0.690028 4.149L4.35303 3.856L5.76303 0.463003C5.81993 0.325626 5.91638 0.208264 6.04013 0.125824C6.16387 0.0433847 6.30933 -0.000410263 6.45803 2.89654e-06Z"
          fill="currentColor"
          fillRule="evenodd"
        />
      </svg>
    </a>
  );
};

export { GithubStarsButton };
