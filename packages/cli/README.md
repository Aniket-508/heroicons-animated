# heroicons-animated

The command line for [Heroicons Animated](https://www.heroicons-animated.com): search the 2,740 animated icons, add them to your project as files in your framework's format, give AI agents the same powers over MCP, and install the icon-design skill that teaches them to draw matching icons.

The 316 Heroicons in outline and solid are free. The extended set, the other styles (duostroke, duosolid, contrast, glass), sharp corners, sound and the icon-design skill need [Heroicons Animated Pro](https://www.heroicons-animated.com/pro).

Needs Node.js 18.3 or later.

```bash
npx heroicons-animated init
npx heroicons-animated add beaker bolt
```

## Commands

### `login [key]`

Checks your Pro licence key with the server and saves it to `~/.config/heroicons-animated/config.json` (or `$XDG_CONFIG_HOME/heroicons-animated/config.json`), readable by you alone. Without a key argument it asks for one without echoing it, or reads the first line of stdin:

```bash
npx heroicons-animated login
echo "$KEY" | npx heroicons-animated login
```

Your key is on your [account page](https://www.heroicons-animated.com/account).

### `logout`

Removes the saved key.

### `whoami [--json]`

Shows your plan, member number and email, and where the key came from: `HEROICONS_ANIMATED_KEY` or the saved config. Exits with 1 when there is no key or the server refuses it.

### `search <words...> [--category <id>] [--limit <n>] [--json]`

Searches icons by name and keyword, and says which are free.

```bash
npx heroicons-animated search arrow left --limit 10
npx heroicons-animated search chart --category charts --json
```

`--limit` takes 1 to 100 (default 25).

### `categories [--json]`

Lists the categories with how many icons each holds.

### `init`

Detects your framework and writes `heroicons-animated.json`, the defaults `add` uses:

```json
{
  "animation": "css",
  "dir": "src/components/icons",
  "format": "react-ts",
  "sound": false,
  "style": ["outline"],
  "variant": "standard"
}
```

It takes the same `--format`, `--dir`, `--style`, `--variant`, `--animation` and `--sound` flags as `add`, and `--overwrite` to replace an existing file.

### `add <names...>`

Fetches each icon in each style and writes it into your project.

```bash
npx heroicons-animated add beaker bolt
npx heroicons-animated add beaker --style outline,glass --variant sharp
npx heroicons-animated add beaker --format svg
```

| Flag | Meaning |
| --- | --- |
| `-f, --format <id>` | `svg`, `vanilla`, `react`, `react-ts`, `react-native`, `react-native-ts`, `solid`, `solid-ts`, `preact`, `preact-ts`, `vue`, `svelte`, `angular`, `astro` or `hono`. |
| `-d, --dir <path>` | Where the files go, relative to the project. |
| `-s, --style <a,b>` | One or more of `outline` (default), `solid`, `duostroke`, `duosolid`, `contrast`, `glass`. |
| `--variant <name>` | `standard` (default) or `sharp` corners. |
| `--animation <name>` | `css` (default, no dependencies) or `motion` (needs the [motion](https://motion.dev) package). |
| `--sound` | Include the icon's sound. |
| `--overwrite` | Replace files that already exist. Without it, existing files are left alone. |
| `--json` | Print the result as JSON. |

Flags win over `heroicons-animated.json`, which wins over detection. Without either, the format comes from your `package.json`:

| Dependency | Format |
| --- | --- |
| `react-native`, `expo` | `react-native` (`react-native-ts` with a tsconfig.json) |
| `@angular/core` | `angular` |
| `astro` | `astro` |
| `svelte`, `@sveltejs/kit` | `svelte` |
| `vue`, `nuxt` | `vue` |
| `solid-js` | `solid` (`solid-ts`) |
| `preact` | `preact` (`preact-ts`) |
| `next`, `react` | `react` (`react-ts`) |
| `hono` | `hono` |
| anything else | `vanilla` |

Files go to `src/components/icons` when the project has a `src/` directory, otherwise `components/icons`; SVG files go to `public/icons`. React, Preact, Solid and vanilla icons are also exported from an `index.ts` (TypeScript formats) or `index.js` in that directory, so you can import them by name:

```tsx
import { BeakerIcon, BoltIcon } from "@/components/icons";
```

`add` ends by printing the install command (npm, pnpm, yarn or bun, from your lockfile) for any package the icons import that your `package.json` lacks, such as `motion` or `react-native-svg`. It exits with 1 when any icon failed.

### `skill [--agent <name>] [--dir <path>] [--json]`

Installs `heroicons-animated-icon-design`, the agent skill for drawing custom icons that match heroicons-animated: Heroicons' 24 grid and 1.5 stroke, the six styles and sharp corners, and motion and sound in the library's conventions. It needs Pro and uses the key from `login` or `HEROICONS_ANIMATED_KEY`.

```bash
npx heroicons-animated skill
npx heroicons-animated skill --agent claude
npx heroicons-animated skill --dir ~/.claude/skills
```

| Flag | Meaning |
| --- | --- |
| `-a, --agent <name>` | Which agent's skills directory to write into: `agents` (default, `.agents/skills`), `claude` (`.claude/skills`) or `cursor` (`.cursor/skills`). |
| `-d, --dir <path>` | Another skills directory, relative to the project, such as your user-level one. |
| `--json` | Print the result as JSON. |

The skill goes into its own folder, `heroicons-animated-icon-design`, in that directory. Run the command again to update it: the earlier copy is replaced whole.

### `mcp`

Runs a [Model Context Protocol](https://modelcontextprotocol.io) server on stdio, so AI agents in your editor can find icons and add them to the project they are working in. Its tools:

- `search_icons { query, category?, limit? }`
- `list_categories {}`
- `get_icon { name, format?, style?, variant?, animation?, sound? }`: the file's code
- `get_icon_svg { name, style?, variant? }`
- `add_icons { names, format?, style?, variant?, animation?, sound?, dir?, overwrite? }`: writes the icons into the current project, as `add` does

Add it to your client's MCP configuration:

```json
{
  "mcpServers": {
    "heroicons-animated": {
      "command": "npx",
      "args": ["-y", "heroicons-animated", "mcp"]
    }
  }
}
```

It uses the key from `login`, or one set in the server's `env` as `HEROICONS_ANIMATED_KEY`.

## Environment

| Variable | Meaning |
| --- | --- |
| `HEROICONS_ANIMATED_KEY` | Pro licence key; takes precedence over the one saved by `login`. |
| `HEROICONS_ANIMATED_API` | API base URL, default `https://www.heroicons-animated.com`. |

## Exit codes

`0` on success, `1` when something failed (including `add` when any icon could not be added), `2` for a mistyped command or flag.

## License

[MIT](../../LICENSE)
