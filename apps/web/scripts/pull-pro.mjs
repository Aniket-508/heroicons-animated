// Pulls the Pro icons into this site, so `dev` and `build` show them. The
// private Pro repo comes from, in order:
//
//   1. a checkout beside this repo, or at HA_PRO_DIR (local development);
//   2. a shallow clone made with HA_PRO_TOKEN, a read-only GitHub token set as
//      a build environment variable (deployments); the clone is deleted after.
//
// Without either it does nothing and the site keeps its free library, so CI and
// anyone else's build are unaffected. What it writes (`pro/`, `public/pro/`) is
// gitignored: never commit it.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const web = path.resolve(import.meta.dirname, "..");
const local = path.resolve(
  process.env.HA_PRO_DIR ?? path.join(web, "../../../heroicons-animated-pro")
);
const REPO =
  process.env.HA_PRO_REPO ??
  "https://github.com/Aniket-508/heroicons-animated-pro.git";
const token = process.env.HA_PRO_TOKEN;

const isProRepo = (dir) => existsSync(path.join(dir, "scripts/site.ts"));

/** Clones the Pro repo with the token, without putting the token in the URL. */
const clone = () => {
  const dir = mkdtempSync(path.join(tmpdir(), "ha-pro-"));
  const auth = Buffer.from(`x-access-token:${token}`).toString("base64");
  execFileSync(
    "git",
    [
      "-c",
      `http.extraHeader=Authorization: Basic ${auth}`,
      "clone",
      "--depth",
      "1",
      "--quiet",
      REPO,
      dir,
    ],
    {
      stdio: ["ignore", "inherit", "inherit"],
    }
  );
  execFileSync("pnpm", ["install", "--frozen-lockfile", "--dir", dir], {
    stdio: "inherit",
  });
  return dir;
};

const pull = (dir) =>
  execFileSync("pnpm", ["--dir", dir, "site", "--web", web], {
    stdio: "inherit",
  });

if (isProRepo(local)) {
  pull(local);
} else if (token) {
  const dir = clone();
  try {
    pull(dir);
  } finally {
    rmSync(dir, { force: true, recursive: true });
  }
} else {
  console.log(
    "Pro repo not found and no HA_PRO_TOKEN: building the free library."
  );
}
