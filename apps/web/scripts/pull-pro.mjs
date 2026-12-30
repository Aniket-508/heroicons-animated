// Pulls the Pro icons into this site, so `dev` and `build` show them. The
// private Pro repo comes from, in order:
//
//   1. a checkout beside this repo, or at HA_PRO_DIR (local development);
//   2. a shallow SSH clone made with HA_PRO_DEPLOY_KEY, the private half of a
//      read-only deploy key on the Pro repo, set as a build environment
//      variable (deployments). The key file and the clone are deleted after.
//
// Without either it does nothing and the site keeps its free library, so CI and
// anyone else's build are unaffected. What it writes (`pro/`, `public/pro/`) is
// gitignored: never commit it.
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const web = path.resolve(import.meta.dirname, "..");
const local = path.resolve(
  process.env.HA_PRO_DIR ?? path.join(web, "../../../heroicons-animated-pro")
);
const REPO =
  process.env.HA_PRO_REPO ??
  "git@github.com:Aniket-508/heroicons-animated-pro.git";
const deployKey = process.env.HA_PRO_DEPLOY_KEY;

const isProRepo = (dir) => existsSync(path.join(dir, "scripts/site.ts"));

const pull = (dir) =>
  execFileSync("pnpm", ["--dir", dir, "site", "--web", web], {
    stdio: "inherit",
  });

const SHOWCASE = [
  "bell",
  "heart",
  "rocket-launch",
  "envelope",
  "lock-closed",
  "camera",
  "musical-note",
  "sparkles",
];

const pick = (source, names) =>
  Object.fromEntries(
    names
      .filter((name) => Object.hasOwn(source, name))
      .map((name) => [name, source[name]])
  );

/** Saves just the hero showcase so it can render on the server, before any fetch. */
const writeHeroArt = () => {
  const free = JSON.parse(
    readFileSync(path.join(web, "public/pro/free.json"), "utf-8")
  );
  const showcase = JSON.parse(
    readFileSync(path.join(web, "public/pro/showcase.json"), "utf-8")
  );
  const names = SHOWCASE.filter((name) =>
    Object.hasOwn(free.svgs.outline, name)
  );
  const art = {
    free: {
      motion: pick(free.motion, names),
      svgs: {
        outline: pick(free.svgs.outline, names),
        solid: pick(free.svgs.solid, names),
      },
    },
    showcase: {
      sharp: pick(showcase.sharp, names),
      styles: Object.fromEntries(
        Object.entries(showcase.styles).map(([style, svgs]) => [
          style,
          pick(svgs, names),
        ])
      ),
    },
  };
  writeFileSync(path.join(web, "pro/hero-art.json"), JSON.stringify(art));
};

/** Clones the Pro repo over SSH with the deploy key, pulls, and cleans up. */
const pullWithDeployKey = () => {
  const work = mkdtempSync(path.join(tmpdir(), "ha-pro-"));
  const keyFile = path.join(work, "key");
  const dir = path.join(work, "repo");
  try {
    // Environment variables often lose the key's final newline; ssh needs it.
    writeFileSync(keyFile, `${deployKey.trim()}\n`, { mode: 0o600 });
    const git = (...args) =>
      execFileSync("git", args, {
        env: {
          ...process.env,
          GIT_SSH_COMMAND: `ssh -i "${keyFile}" -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile="${path.join(work, "known_hosts")}"`,
        },
        stdio: ["ignore", "inherit", "inherit"],
      });
    // `social/` holds hundreds of MB of marketing videos and images the site
    // never reads. Without blobs up front, the checkout downloads only the rest.
    git(
      ..."clone --depth 1 --filter=blob:none --no-checkout --quiet".split(" "),
      REPO,
      dir
    );
    git("-C", dir, "sparse-checkout", "set", "--no-cone", "/*", "!/social/");
    git("-C", dir, "checkout", "--quiet");
    rmSync(keyFile, { force: true });
    execFileSync("pnpm", ["install", "--frozen-lockfile", "--dir", dir], {
      stdio: "inherit",
    });
    pull(dir);
  } finally {
    rmSync(work, { force: true, recursive: true });
  }
};

if (isProRepo(local)) {
  pull(local);
  writeHeroArt();
} else if (deployKey) {
  pullWithDeployKey();
  writeHeroArt();
} else {
  console.log(
    "Pro repo not found and no HA_PRO_DEPLOY_KEY: building the free library."
  );
}
