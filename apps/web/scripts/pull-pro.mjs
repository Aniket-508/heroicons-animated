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
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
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

/** Clones the Pro repo over SSH with the deploy key, pulls, and cleans up. */
const pullWithDeployKey = () => {
  const work = mkdtempSync(path.join(tmpdir(), "ha-pro-"));
  const keyFile = path.join(work, "key");
  const dir = path.join(work, "repo");
  try {
    // Environment variables often lose the key's final newline; ssh needs it.
    writeFileSync(keyFile, `${deployKey.trim()}\n`, { mode: 0o600 });
    execFileSync("git", ["clone", "--depth", "1", "--quiet", REPO, dir], {
      env: {
        ...process.env,
        GIT_SSH_COMMAND: `ssh -i "${keyFile}" -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o UserKnownHostsFile="${path.join(work, "known_hosts")}"`,
      },
      stdio: ["ignore", "inherit", "inherit"],
    });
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
} else if (deployKey) {
  pullWithDeployKey();
} else {
  console.log(
    "Pro repo not found and no HA_PRO_DEPLOY_KEY: building the free library."
  );
}
