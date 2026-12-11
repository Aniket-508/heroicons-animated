# Website revamp, Pro icon styles, extended set and Dodo Payments

Status: **Phases 1 (data) and 2 (site shell) done.** Phase 3 (payments) is next and needs Dodo test keys and product IDs. Decisions taken in the first review are marked **[Decided]**. The remaining open items are marked **[Decide]** and collected in [Open questions](#open-questions).

---

## 1. Goals

1. Redesign the site (home, a full `/icons` library, pricing) with the references as inspiration:
   - [reicon.dev](https://reicon.dev/): dark, quiet marketing hero; the library has a category sidebar, style filter and size filter.
   - [jiggicons.com](https://jiggicons.com/): home page shows the same icons in every style side by side, "click to hear" sound, one-time pricing in tiers, "I have a key" unlock in the library.
   - [lunicons.app](https://lunicons.app/): pill nav, a style comparison card in the hero, paid categories greyed with a `paid` badge, an "unlock N more icons" block under the free grid.
   - The screenshot (Reicon's library): 3 columns — category sidebar, searchable grid, inspector panel (preview, color, variant, format, size, stroke width, copy/download).
2. Keep **the current theme exactly**: colours, fonts, shapes and the bordered `view-container` look (see §2).
3. Sell a **Pro** tier through **Dodo Payments**:

   |  | Free (MIT, open source) | Pro (paid licence) |
   | --- | --- | --- |
   | Heroicons core set, **outline**, animated | ✅ | ✅ |
   | Heroicons core set, **solid**, animated | ✅ (new work) | ✅ |
   | **Duotone**, **tonal**, **glass** styles | — | ✅ |
   | **Extended set** (new icons in heroicons' style, drawn with the `icon-set-extend` skill) | — | ✅ (all 5 styles) |
   | **Sound design** (per-icon audio) | — | ✅ |

4. Grow the icon set with [`shadcn-labs/skills/icon-set-extend`](https://github.com/shadcn-labs/skills/tree/HEAD/skills/icon-set-extend).

Not in scope here: changing the free packages' public API, or the per-framework packages the other agent is generating, beyond adding a `style` dimension to the shared data (§6).

---

## 2. Theme we keep (non-negotiable)

These come from the current `docs/theme.css` / `blume.config.ts` and stay as they are:

| Token | Light | Dark |
| --- | --- | --- |
| Background | `#f5f5f5` | `#171717` |
| Foreground | `#000` | `#fff` |
| Primary (accent, selection, active tab, CTA) | `#8b5cf6` | `#8b5cf6` |
| Secondary text | `#3f3f47` | `#d4d4d4` |
| Card surface | `#fff` | `#0a0a0a` |
| Chip / muted surface | `#e5e5e5` / `neutral-200` | `#262626` |
| Borders | `neutral-200` | `neutral-800` |

- Fonts: **Goeist Sans** (UI, headings) and **Goeist Mono** (names, CLI, labels).
- Shapes: squircle corners (`corner-shape: squircle`, 20/30px cards, 14/20px buttons), CLI block with package-manager tabs, bordered `view-container` (max 1292px, `xl:border-x`).
- Existing pieces we reuse as they are: header (logo, Sponsor, theme toggle `⌘U`, GitHub stars), `CliBlock`, `Card` + hover actions, `IconState` copy feedback, tooltips, toaster, the author quote block.

The references are layout inspiration only. We are **not** copying Reicon's grey or Lunicons' blue.

---

## 3. Information architecture

| Route | What | Rendering |
| --- | --- | --- |
| `/` | Marketing home (§4.1) | Blume content page, `mode: custom`, React island(s) |
| `/icons` | Library app (§4.2) | One React island in a full-width shell |
| `/icons/[slug]` | Same library with that icon selected in the inspector; keeps one SEO page per icon, `.md` mirror, sitemap entry | Prerendered from the custom source we already have (`lib/icons-source.ts`) |
| `/pricing` | Pricing + licence FAQ (§4.3) (also a section on `/`) | Content page |
| `/docs/*` | Install per framework, props, sound, Pro/licence usage, CLI, MCP | Blume's normal docs layout (sidebar + TOC) — what Blume is built for |
| `/thanks` | After checkout: shows the licence key, "unlock this browser", next steps | Server-rendered |
| `/license` | Licence terms (free MIT vs Pro commercial) | Content page |
| `/api/*` | Checkout, licence, Pro assets, webhooks (§5) | Vercel functions |

Header nav (desktop): **Icons · Docs · Pricing** + existing Sponsor / theme / GitHub, then a primary **Get Pro** button. If the browser holds a valid key, the button becomes a "Pro" chip and opens the key menu.

---

## 4. Layouts

### 4.1 Home `/`

Sections top to bottom. Everything stays inside the bordered `view-container`, separated by full-width rules as now.

```
┌───────────────────────────── header ─────────────────────────────┐
│ [logo] heroicons-animated     Icons Docs Pricing   ♥ ☀ ★212 [Get Pro]│
├──────────────────────────────────────────────────────────────────┤
│ HERO                                                             │
│  (Backed by ▲Vercel OSS)                                         │
│  Beautifully animated heroicons^                                 │
│  mono sub-copy (316 free + N Pro icons, 5 styles, sound)         │
│  [Browse icons]  [Get Pro — $X]                                  │
│  CliBlock (pnpm|npm|yarn|bun, rotating icon name)  ← unchanged   │
├──────────────────────────────────────────────────────────────────┤
│ STYLE SHOWCASE (Lunicons hero card + Jiggicons sampler)          │
│   outline  ○ ○ ○ ○ ○ ○ ○ ○ ○ ○        free                      │
│   solid    ● ● ● ● ● ● ● ● ● ●        free                      │
│   duotone  ◐ ◐ ◐ ◐ ◐ ◐ ◐ ◐ ◐ ◐        PRO                       │
│   tonal    ◑ ◑ ◑ ...                   PRO                       │
│   glass    ◍ ◍ ◍ ...                   PRO                       │
│   hover a column → it animates in every style; 🔊 toggle plays    │
│   its sound (Pro preview)                                        │
├──────────────────────────────────────────────────────────────────┤
│ FEATURES grid (3×2): N icons · 5 styles · motion per icon ·      │
│ sound · reduced-motion/mute · 14 frameworks + CLI + shadcn + MCP │
├──────────────────────────────────────────────────────────────────┤
│ FRAMEWORKS strip: React, Vue, Svelte, Solid, Angular, Preact,    │
│ Astro, React Native, Hono, vanilla JS, SwiftUI, Compose, Flutter │
├──────────────────────────────────────────────────────────────────┤
│ FREE SAMPLER: ~48 free icons as the current cards,               │
│ [See all icons →]  (full grid lives on /icons)   [Decided]       │
├──────────────────────────────────────────────────────────────────┤
│ QUOTE block (author, animations.dev) ← unchanged                 │
├──────────────────────────────────────────────────────────────────┤
│ PRICING (§4.3)                                                   │
├──────────────────────────────────────────────────────────────────┤
│ FAQ (accordion)                                                  │
├──────────────────────────────────────────────────────────────────┤
│ footer: links · license · socials · © line                       │
└──────────────────────────────────────────────────────────────────┘
```

**[Decided] Sampler on home, full grid on `/icons`.** All three references keep the browsable library on its own page and show only a sampler or style showcase on the home page. Our home page also has to sell Pro now, so the 316-card grid would push pricing and the style showcase too far down.

### 4.2 Library `/icons` (screenshot layout, our theme)

Desktop (≥1280px): three columns in a full-height app shell under our header. The inner panels use our card surface (`#fff` / `#0a0a0a`) on the page background, with squircle radii.

```
┌──────────────────────────── site header ────────────────────────────┐
├──────────────┬──────────────────────────────────────┬───────────────┤
│ SIDEBAR 240  │ GRID                                 │ INSPECTOR 320 │
│              │ [🔍 Search icons…           ⌘K] 🔊   │ icons › bell  │
│ ▣ All icons  │ Outline·Solid·Duotone🔒·Tonal🔒·Glass🔒 │ ┌───────────┐ │
│ ─ Core       │ 316 icons · 120 Pro                  │ │   (bell)  │ │
│ → Arrows  42 │ ┌────┐┌────┐┌────┐┌────┐┌────┐       │ │  ▶  🔊🔒   │ │
│ ✉ Comms   18 │ │ ⌂  ││ ✉  ││ ⚙  ││ 🔔 ││ ☆  │       │ └───────────┘ │
│ ▤ Files   21 │ │home││mail││cog ││bell││star│       │ Color  ●#000  │
│ …            │ └────┘└────┘└────┘└────┘└────┘       │ Style ○ ● ◐◑◍ │
│ ─ Extended PRO│ …hover = animate, click = select     │ Format React ▾│
│ 🔒 Weather  24│                                      │ Size   24px ▾ │
│ 🔒 Dev      30│ ── when free filter ends ──          │ Stroke 1.5px  │
│              │ ┌ Unlock 120 more icons, 3 styles, ┐ │ ☐ Scale w/size│
│              │ │ sound — [Get Pro] [I have a key] │ │ ☑ currentColor│
│              │ └──────────────────────────────────┘ │ ☑ Copy on click│
│ ──────────── │                                      │ [  Copy  ]    │
│ Licence: Free│                                      │ [ Download ]  │
│ [I have a key]│                                     │ CliBlock      │
└──────────────┴──────────────────────────────────────┴───────────────┘
```

**Sidebar**

- "All icons", then the **Core** categories with counts, then the **Extended (PRO)** categories with lock + count (Lunicons pattern).
- Footer: licence state ("Free" / "Pro · Personal") and **I have a key**.
- Categories are new: today we only have keywords. Mapping 316 icons to ~15 categories is a one-time data task (§6).
- **[Decided]** Theme switching stays in the header only (`⌘U`). The screenshot's light/dark/system control at the bottom of the sidebar is not added.

**Grid header**

- Search (Fuse, `⌘K`, `?search=` in the URL — today's behaviour).
- Style segmented control. Paid styles show a lock until a valid key is present.
- Count line: "316 icons · 120 Pro".
- Global sound toggle (off by default; respects mute and reduced motion).

**Grid cells**

- Today's card, smaller and denser: icon + mono name.
- Hover animates. Click selects and updates the inspector and the URL (`/icons/bell`, via `history.replaceState`, so the selection survives reload and share).
- No per-card hover actions; actions move to the inspector. Keyboard: arrows move the selection, `Enter` copies.
- Locked cells follow §5.5: the curated showcase Pro icons render in full; every other Pro icon is a dimmed placeholder with a 🔒 corner.

**Inspector**

- Breadcrumb, then a large preview card: loops the animation, replay ▶ button, sound ▶ (Pro).
- Controls:
  - Color: hex input + swatch; disabled while "use currentColor" is on.
  - Style: 5 round swatches, as in the screenshot's Variant row; locked ones show a lock.
  - Format: React, Vue, Svelte, Solid, Angular, Preact, Astro, React Native, SVG (static), PNG (Pro).
  - Size: 16 / 20 / 24 / 32 / 48. Stroke width (outline only; heroicons default 1.5). Scale stroke with size. Use currentColor. Copy on click.
- **Copy** (primary, our `#8b5cf6` button) copies the code for the chosen format/style. **Download** saves a file. Both use the existing `IconState` feedback.
- Then: `CliBlock` for this icon, **Open in v0**, keywords, "Similar icons" (4–6). These keep today's icon page content, so `/icons/[slug]` loses nothing.

**Tablet (768–1279px):** sidebar collapses to a drawer (hamburger left of the search). The inspector stays as the right column.

**Mobile (<768px):** single column. Categories open as a sheet from a "Categories" pill, styles become a horizontal scroll pill row, and the inspector opens as a **bottom sheet** on tap. Touch devices keep today's play button, since hover doesn't exist there.

### 4.3 Pricing (section on `/` and the `/pricing` page)

**[Decided] Lunicons model: Personal + Team with seats**, one-time payment, in our card style:

```
┌──── Free ─────┐ ┌──── Personal ★ ─────┐ ┌──────── Team ─────────┐
│ $0            │ │ $34.99 once  (TBD)  │ │ $95.99 once  (TBD)    │
│ outline+solid │ │ one person,         │ │ 5 seats included      │
│ animated,     │ │ freelancers incl.   │ │ team size  [−] 5 [+]  │
│ 316 icons,    │ │ • duotone, tonal,   │ │ +$12.79 / extra seat  │
│ 14 frameworks,│ │   glass             │ │  (TBD)                │
│ MIT           │ │ • extended set      │ │ • everything in       │
│               │ │ • sound design      │ │   Personal            │
│               │ │ • shadcn registry,  │ │ • one key for the team│
│               │ │   CLI, ZIP, MCP     │ │ • priority icon       │
│               │ │ • lifetime updates  │ │   requests + support  │
│ [Browse icons]│ │ [Get Personal]      │ │ [Get Team — $X]       │
└───────────────┘ └─────────────────────┘ └───────────────────────┘
          Already bought? [I have a key] · 14-day refund (TBD)
```

- The Team card has a seat stepper (5 included, extra seats add to the price live), as on Lunicons.
- Prices are **placeholders** copied from Lunicons' scale until you set real ones. A launch discount with countdown (both references have one) is optional.

---

## 5. Payments and licensing with Dodo Payments

### 5.1 Dodo setup (dashboard, once)

- Products (one-time):
  - **Personal**: with a License Key entitlement, **automatic** fulfillment (Dodo generates and emails the key), no expiry, activations limit 3 (one person's browsers/machines/CI).
  - **Team**: base price covers 5 seats, with a License Key entitlement in **manual** fulfillment (we set the key's activation limit from the seat count, see below), no expiry.
  - **Extra seat**: a plain one-time product bought with a quantity next to Team. No entitlement.
- Team checkout sends `product_cart: [{ team, 1 }, { extra_seat, n }]`. Dodo creates a pending licence grant and fires `entitlement_grant.created`. Our webhook reads the payment's cart, computes `seats = 5 + n`, and calls _Fulfill License Key Grant_ with `activations_limit = seats × 3`. Dodo then emails the key as usual. Still no database: the seat count lives on the key at Dodo.
- Adding seats later: a checkout for `extra_seat × n` with the existing key in metadata. The webhook raises that key's activation limit through Dodo's update-licence-key API.
- Activation message (both tiers): "Paste the key at heroicons-animated.com/icons → I have a key, or run `npx heroicons-animated login <key>`."
- Webhook endpoint subscribed to `payment.succeeded`, `refund.succeeded` and `entitlement_grant.*`.
- Env on Vercel: `DODO_PAYMENTS_API_KEY`, `DODO_PAYMENTS_WEBHOOK_SECRET`, `DODO_PAYMENTS_ENVIRONMENT` (`test_mode` / `live_mode`), `DODO_PRODUCT_PERSONAL`, `DODO_PRODUCT_TEAM`, `DODO_PRODUCT_EXTRA_SEAT`, `LICENSE_COOKIE_SECRET`.

### 5.2 Flow

```mermaid
sequenceDiagram
  participant U as Browser
  participant S as Site (/api)
  participant D as Dodo
  U->>S: GET /api/checkout?plan=personal
  S->>D: checkoutSessions.create(product, return_url=/thanks)
  D-->>S: checkout_url
  S-->>U: 302 checkout_url
  U->>D: pays
  D-->>U: email with licence key
  D-->>S: webhook payment.succeeded (logged; refunds disable keys at Dodo)
  D-->>U: redirect /thanks?payment_id=…
  U->>S: /thanks looks up the key for that payment, shows it
  U->>S: POST /api/license {key}  ("I have a key" or the /thanks button)
  S->>D: licenses.activate(key, name="web:<random id>") or validate
  D-->>S: valid / active
  S-->>U: Set-Cookie ha_pro=<signed token: tier, keyHash, exp 7d>
  U->>S: GET /api/pro/... (cookie)  → S verifies the signature and re-validates with Dodo after 24h
```

- **No database.** Dodo is the source of truth for keys, refunds and revocations. Our server only signs a short-lived cookie and re-checks Dodo (`licenses.validate` is a public endpoint) when it ages. A refund disables the key at Dodo, so access ends at the next re-check.
- The CLI / shadcn registry send the key as `Authorization: Bearer <key>`. The server validates it, with a short in-memory cache per instance.
- Server-only code: `endpoints/checkout.ts`, `endpoints/license.ts`, `endpoints/webhook-dodo.ts` (signature verified with `standardwebhooks`), `endpoints/pro/*`. All registered through the existing `integration.ts`, like `open-in-v0`.

### 5.3 One rule for "free vs Pro"

One function decides access everywhere — UI locks, API gating, registry, CLI, `llms.txt` wording:

```ts
type IconStyle = "outline" | "solid" | "duotone" | "tonal" | "glass";
type IconSet = "core" | "extended";
const isFree = (set: IconSet, style: IconStyle, asset: "motion" | "sound") =>
  asset === "motion" &&
  set === "core" &&
  (style === "outline" || style === "solid");
```

### 5.4 Where Pro assets live (they must never be in the public repo or `public/`)

Today everything is MIT and public: `public/r/*.json`, npm packages, GitHub. Pro sources can't follow that path.

- **Private repo** `heroicons-animated-pro` (or a private git submodule): duotone/tonal/glass sources, extended icons, sound files, and the generators that build them.
- Vercel pulls it at build time with a GitHub token into a **server-only** folder that is bundled into the functions. Nothing is copied to `public/`.
- Endpoints, all requiring a licence:
  - `/api/pro/r/[name]-[style].json` — shadcn registry item (component + sound import)
  - `/api/pro/svg/[style]/[name].svg`
  - `/api/pro/sound/[name].mp3`
  - `/api/pro/download/[style].zip` — all icons in one style (built at build time)
  - `/api/pro/mcp` — later
- Free assets stay exactly where they are: public `r/*.json` and the npm packages.
- **[Decide]** (open question 2): private repo + build-time pull (default: boring, versioned) vs Vercel Blob private storage.

### 5.5 What a visitor without a key sees for Pro icons

**[Decided] A curated showcase is fully visible; the rest of Pro stays locked.**

- **Showcase set** (~48 icons, hand-picked for the best effect): ~24 core icons shown in duotone, tonal and glass, plus ~24 extended icons (2–3 per new category) in all five styles. They render in full everywhere — library grid, inspector, home style-showcase rows: real SVG, motion on hover, sound preview on click. Copy, download and registry install still need a key.
- **Every other Pro icon** stays searchable and listed by name (good for SEO and for showing what the set covers) but renders as a **dimmed, blurred low-res PNG placeholder** generated at build time, with a 🔒 corner. No SVG reaches the browser, so the art can't be lifted from the DOM. Selecting one shows the placeholder in the inspector, an "Unlock with Pro" card, and the showcase icons from the same category.
- With a valid key, everything renders in full and every action unlocks.
- The showcase list is one array in the Pro data (`showcase: true` on an entry), so it can change without code changes.

### 5.6 Distribution for Pro

- **shadcn registry** (main path, works for every React-ish user today): users add to `components.json`:
  ```json
  {
    "registries": {
      "@heroicons-animated-pro": {
        "url": "https://www.heroicons-animated.com/api/pro/r/{name}.json",
        "headers": { "Authorization": "Bearer ${HEROICONS_ANIMATED_KEY}" }
      }
    }
  }
  ```
  then `npx shadcn add @heroicons-animated-pro/bell-duotone`.
- **CLI** `npx heroicons-animated add bell --style glass --sound` for non-React targets (Vue, Svelte, SwiftUI…). It reuses the per-target generators the other agent is building (`scripts/gen-*.ts`), run server-side or shipped in the CLI against Pro data fetched with the key. Phase 5.
- **ZIP download** from the library (SVG + PNG + sounds).
- **[Decided] No private npm packages.** Pro ships through the shadcn registry, the CLI and ZIP downloads.

---

## 6. Icon data and production

### 6.1 Data model (extends the shared codegen data)

The other agent's `scripts/extract-icons.ts` → `scripts/.generated/icon-data.json` is already the single source the per-framework generators read. We add the new dimensions there instead of creating a second manifest:

```ts
interface IconEntry {
  name: string; // "bell"
  set: "core" | "extended";
  category: string; // "communication"
  keywords: string[];
  styles: Partial<Record<IconStyle, { node: Node[]; animation: Animation }>>;
  sound?: { file: string; durationMs: number }; // Pro only
}
```

- The public build only ever sees `core` + `outline`/`solid`. The Pro build merges the private repo's entries.
- **Done in Phase 1:**
  - `packages/catalog` (private workspace package `@heroicons-animated/catalog`, TypeScript source, no build step) holds every icon's name, set, category and keywords, the category list, the styles each icon ships, and `isFree()`.
  - `docs/lib/manifest.ts` is gone; the site reads the catalog.
  - `scripts/extract-icons.ts` copies `set`, `category` and `keywords` into `icon-data.json`, and fails if an icon in `packages/react/src/icons` has no catalog entry, or the reverse.
  - The per-style `styles` map inside `icon-data.json` waits for Phase 4a. Until a second style exists, the generators keep reading the outline `node`/`animation` fields unchanged.

### 6.2 Solid style (free, new work)

Source: `@heroicons/react/24/solid` (or the heroicons SVGs). For each of the 316 icons, port the outline motion to the solid shapes. Solid paths are merged and filled, so the part-by-part motions need adapting, not copying. Expect most to reuse the same motion type (rotate/translate/scale on the whole shape or one sub-path) and a minority to need redesign. This is the biggest piece of free-tier work.

### 6.3 Duotone, tonal, glass (Pro)

Generated from outline + solid by a script in the private repo, then hand-tuned per icon:

- **Duotone**: outline strokes in `currentColor` over the solid shape at ~20–30% opacity.
- **Tonal**: the solid shape in two tones of `currentColor` (main body + one secondary sub-path at reduced opacity).
- **Glass**: solid shapes with a gradient fill, a highlight edge and a soft inner shadow, plus a backdrop layer. This is the most hand work. **[Decide]** (open question 3): `currentColor` glass (default) vs a fixed palette (Jiggicons' glass is coloured).

Motion: each style reuses the icon's motion spec, applied to the matching layers.

### 6.4 Extended set (Pro) with `icon-set-extend`

Per the skill:

1. `python3 scripts/infer_spec.py <heroicons outline svgs> --write` → `style-spec.json` + `elements.md` (24px grid, 1.5 stroke, round caps/joins, heroicons' radii and terminals).
2. For each requested icon, pick 3–5 nearest heroicons neighbours, reuse shared parts verbatim, and draw outline first.
3. `validate_icons.py --focus <new icons>` until it reports zero errors.
4. Run the stranger test on a contact sheet that mixes new and existing icons.
5. Derive solid from outline, then duotone/tonal/glass via §6.3. Add motion and sound.

**[Decided — proposal for your review] First wave: ~150 icons in 10 categories.** Picked by checking what Lunicons (30 categories) and Jiggicons (17 categories) cover that heroicons' 316 don't. Heroicons is strong on interface, arrows, files, media, commerce, devices, security, charts, text editing and time. Both references put weight on everyday-object categories heroicons barely touches:

| Category | In Lunicons / Jiggicons | Heroicons today | Example new icons | ~Count |
| --- | --- | --- | --- | --- |
| Weather | weather / — | sun, moon, cloud | cloud-rain, cloud-snow, cloud-lightning, cloud-sun, wind, umbrella, thermometer, snowflake, rainbow, tornado, sunrise, sunset, droplet, fog | 16 |
| Nature & garden | nature & garden / nature | fire, sparkles | leaf, tree, flower, plant-pot, sprout, mountain, wave, paw, feather, bug-alt, shell | 14 |
| Food & drink | food & drink / food & drink | cake | coffee, cup, wine-glass, beer, pizza, burger, apple, carrot, fork-knife, chef-hat, ice-cream, cookie, egg, bread | 16 |
| Travel & transport | maps & travel / travel | truck, rocket, paper-airplane, map | plane, car, bus, train, bicycle, scooter, ship, luggage, passport, hotel-bed, fuel, parking, anchor, compass, tent | 16 |
| Sports & games | sports & games / sports & games | trophy, puzzle-piece | football, basketball, tennis, dumbbell, medal, gamepad, dice, chess-knight, target, stopwatch, flag-checkered, cards | 14 |
| Health & science | health & science / people & health | beaker, heart | heart-pulse, pill, syringe, stethoscope, bandage, dna, atom, microscope, flask, tooth, brain, first-aid | 14 |
| Art & design | layout & shapes / art & design | paint-brush, swatch, eye-dropper | palette, pen-tool, ruler, crop, layers, frame, bezier, eraser, shapes, grid, magic-wand, spray | 12 |
| Developer & tech | tools & industry / technology | code-bracket, command-line, bug-ant, cpu-chip | terminal-window, git-branch, git-commit, git-pull-request, database, api, webhook, cloud-upload-alt, robot, plug, battery-charging, bluetooth, usb, qr-scan, server-cog, keyboard | 16 |
| Emoji & faces | emoji / — | face-smile, face-frown | laugh, wink, sad, angry, surprised, love-eyes, cool, thinking, sleepy, party | 10 |
| Events & holidays | events & holidays / — | gift, cake | party-popper, balloon, christmas-tree, pumpkin, fireworks, confetti, candle, ticket-alt, calendar-heart, ring | 10 |

Later waves, also from the references: clothing, tools & industry (hammer, saw, toolbox), law & government (gavel, ballot), education extras (backpack, pencil-ruler, chalkboard), astrology, letters & numbers, shapes. Each launch icon ships in all 5 styles with motion and sound.

For comparison: Jiggicons gives 80 icons free and Lunicons 85. Our free tier is 316 icons in two animated styles, which is a strong marketing line by itself.

### 6.5 Sound design (Pro)

- One short sound per icon (~100–400 ms), with a few shared material families (click, chime, whoosh, paper, metal…). The sound plays in time with the motion.
- Format: `.mp3` + `.ogg` fallback, normalised loudness.
- Runtime: a small shared audio helper (Web Audio, lazy-loaded, one `AudioContext`). Components get a `sound` prop (`false` by default). It respects a global mute, `prefers-reduced-motion` and the site's 🔊 toggle. Optional stereo pan that follows the motion, like Jiggicons' spatial audio, can come later.
- **[Decide]** (open question 4): source of the sounds — your own recordings/synthesis, a licensed library, or commissioned. The licence must allow redistribution inside customers' apps.

### 6.6 Categories (free + Pro)

**Done in Phase 1:** 18 categories, every core icon assigned (`packages/catalog/src/core-icons.ts`). Sizes:

| Category           | Icons | Category               | Icons |
| ------------------ | ----- | ---------------------- | ----- |
| Arrows             | 56    | Development            | 11    |
| Interface          | 31    | Devices & connectivity | 12    |
| Layout             | 17    | People                 | 12    |
| Text & editing     | 18    | Security               | 7     |
| Communication      | 25    | Status & alerts        | 6     |
| Files & folders    | 27    | Time & calendar        | 4     |
| Media              | 20    | Places & travel        | 14    |
| Commerce & finance | 27    | Weather & nature       | 9     |
| Charts & data      | 7     | Objects & tools        | 13    |

Extended (Pro) icons add to these categories, or add new ones such as Food & drink or Sports & games (§6.4).

---

## 7. Build phases

| Phase | Ships | Depends on |
| --- | --- | --- |
| **0** | This doc agreed; prices, styles-preview policy and storage decided | — |
| **1. Data** | Shared schema with `set`/`category`/`styles`/`sound`; categories for the 316 icons; `isFree()`; site reads the shared data instead of `docs/lib/manifest.ts` | Coordination with the other agent |
| **2. Site shell** | New home (§4.1), `/icons` library (§4.2) with free content only, `/icons/[slug]` selection, `/pricing` and `/license` pages; Pro rows show "coming soon" | 1 |
| **3. Payments** | Dodo products/entitlements (test mode), `/api/checkout`, `/thanks`, `/api/license` + cookie, webhook, "I have a key" UI, locks honour the licence | 2, Dodo account access |
| **4a. Solid (free)** | Animated solid style in the React package, then propagated through the generators | 1 |
| **4b. Pro styles** | Private repo, duotone/tonal/glass generators + tuning, gated `/api/pro/*` endpoints | 3 |
| **4c. Extended set** | First batch via `icon-set-extend`, all 5 styles | 4b, icon list |
| **4d. Sound** | Audio helper, `sound` prop, sound files, gated delivery | 3 |
| **5. Distribution** | Pro shadcn registry, ZIP downloads, CLI, docs pages, `llms.txt` covering Pro (described, not leaked) | 4b–d |

Phases 2 and 3 can ship before any Pro art exists: the Pro styles show "coming soon" and checkout can stay in test mode.

**Phase 2 as built** (originally in `docs/`, now `apps/web/`): home in `components/home-page.tsx` (hero, style showcase, features, frameworks, 24-icon sampler, pricing, FAQ); the library in `components/icon-library.tsx` + `icon-inspector.tsx`, served by `content/icons/index.mdx` (`/icons`) and the icons source (`/icons/<name>`, the icon preselected and its name as the `h1`); selection rewrites the URL with `history.replaceState`, `?search=` and `?category=` mirror the filters, and inspector settings persist in `localStorage`. Copy formats come from `lib/formats.ts` (SVG reads `packages/static/icons/*.svg`, so those files must be committed before deploy). Prices live in `PRICING` (`constants.ts`), FAQ copy in `lib/faq.ts`; buy buttons read "Coming soon". `/license` is a prose page; Blume's footer slot renders `SiteFooter`.

**Redesign after review:** the bordered column look is gone (no side rules or section borders; `view-container` is now a plain 1200 px container). Home is now hero with a live five-style matrix, a bento of features, a playground modelled on reicon.dev's (preview, colour, size, stroke, hover/loop motion, 80-icon grid), how-it-works steps, pricing with per-feature icons, a split FAQ, a final call to action and a footer with a wordmark (`components/home/*`). The header is a sticky floating bar with a pill nav. Duotone, tonal and glass previews are layered from Heroicons' own outline and solid drawings (`components/home/glyph.tsx`) and marked Pro · soon until the real Pro art exists.

**Workspace and theme:** the site moved from `docs/` to `apps/web/` (package `@heroicons-animated/web`, root scripts `web`, `web:dev`, `web:build`); the Vercel project's Root Directory must be `apps/web`. UI is stock shadcn base-ui components (`components/ui`, style `base-nova`) on shadcn's standard theme variables (`--background`, `--primary`, `--radius`, …) in `theme.css`, set to the site palette. Squircles come from the same variables: where the browser supports `corner-shape`, `--radius` grows and every element gets `corner-shape: squircle` (`rounded-full` stays round); elsewhere corners are plain rounded. `/docs` is a Blume docs section in `content/docs/` (getting started, one page per framework, guides, Pro, resources), linked from the header and footer.

**Tooling:** Biome is replaced by Ultracite with oxlint (`oxlint.config.mts`) and oxfmt (`oxfmt.config.mts`); `pnpm check` / `pnpm fix` run both, and lefthook runs `ultracite fix` on staged files before each commit. Generated icon sources and MDX are excluded from formatting (oxfmt joins Blume's `:::` callout lines).

---

## 8. Risks and things you should know

- **Open source vs paid.** The repo and packages are MIT today. Pro art, sounds and generators must live outside this public repo (§5.4). Otherwise anyone can take them under MIT, and code already published can't be relicensed.
- **Leakage.** Anything shown in a browser can be copied. Gate motion, sound, packages and downloads; accept that static previews may be copied (§5.5).
- **Workload.** Solid animations (316) plus three Pro styles (×316, plus the extended icons) plus sounds is a large design job. Generators give a first pass; quality needs hand-tuning per icon. Plan to launch Pro with a subset if needed.
- **Blume fit.** Blume handles `/docs`, SEO, `llms.txt` and `.md` mirrors well. `/icons` is one big React island inside a custom page, which already works today. Server endpoints keep using our `integration.ts` + Vercel adapter. No framework change is needed.
- **Concurrent work.** The other agent owns the packages and the codegen pipeline. The schema change in Phase 1 needs one owner.
- **Tax and invoices.** Dodo is merchant of record, so VAT/sales tax and invoices are handled by Dodo.

---

## Decisions so far

| # | Topic | Decision |
| --- | --- | --- |
| 1 | Pricing model | Lunicons model: **Personal** + **Team** (5 seats included, extra seats priced per seat), one-time payment (§4.3) |
| 2 | Bundle vs add-ons | One Pro bundle: paid styles + extended set + sound |
| 3 | Pro previews | Curated ~48-icon showcase fully visible; all other Pro icons are blurred PNG placeholders (§5.5) |
| 4 | Home grid | Sampler + "See all icons →"; full grid on `/icons` |
| 5 | Theme control | Header toggle only (no sidebar theme control) |
| 6 | Private npm packages | No; shadcn registry + CLI + ZIP |
| 7 | Docs section | Yes, `/docs` in Blume's docs layout |
| 8 | Extended set wave 1 | ~150 icons in 10 categories (§6.4) — proposal, edit freely |
| 9 | Data schema owner | Catalog in `packages/catalog`, merged into the shared `icon-data.json` by `extract-icons.ts` (Phase 1) |

## Open questions

These have a default I'll use unless you say otherwise:

1. **Prices**: placeholders are Personal $34.99, Team $95.99 (5 seats), extra seat $12.79, 14-day refund. Real numbers, and a launch discount + end date?
2. **Pro storage**: default is a private GitHub repo pulled at build time (alternative: Vercel Blob).
3. **Glass colour**: default is monochrome glass built from `currentColor`, so it follows the theme and the colour picker (alternative: a fixed colourful palette like Jiggicons).
4. **Sound source**: who makes the sounds (your own recordings/synthesis, a licensed library, or commissioned)? The licence must allow redistribution inside customers' apps.
5. **Dodo account**: I'll need test-mode API keys and the three product IDs before Phase 3.
