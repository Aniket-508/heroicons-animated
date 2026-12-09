// Pulls the Pro icons into this site when the private Pro repo is checked out
// beside it (or at HA_PRO_DIR), so `dev` and `build` show them. Without the
// repo it does nothing and the site keeps its free library, so CI and anyone
// else's build are unaffected. What it writes (`pro/`, `public/pro/`) is
// gitignored: never commit or deploy it without a licence check.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const web = path.resolve(import.meta.dirname, "..");
const pro = path.resolve(
  process.env.HA_PRO_DIR ?? path.join(web, "../../../heroicons-animated-pro")
);

if (existsSync(path.join(pro, "scripts/site.ts"))) {
  execFileSync("pnpm", ["--dir", pro, "site", "--web", web], {
    stdio: "inherit",
  });
} else {
  console.log("Pro repo not found: building the free library.");
}
