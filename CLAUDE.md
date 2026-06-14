# Dragon Ball Xenoverse 2 Knowledge Platform

Dual-purpose wiki for DB Xenoverse 2 (final-DLC-era game, June 2026 — XV3 expected 2027): a human-readable site AND an AI-queryable corpus. Content-as-data: ~2,326 markdown files in `content/` render to ~2,336 static pages via Next.js 16. **The entire site was audited against the game's own files (June 2026 Steam depot)** — every price, drop %, stat, and unlock chain on a page marked `confidence: datamined` comes from the game data, not community folklore.

**Git repo** (initialized 2026-06-14; a pristine baseline was committed before the audit-fix pass, so changes are revertible). Manual backup zips also live in `backups/`.

## Commands

- `npm run dev` — dev server at localhost:3000 (user usually has it running)
- `npm run build` — static build; expect ~2,336 pages green
- `python tools/check_guide_links.py` — validates wikilinks + TOC anchors in guides
- `python tools/eqcard.py --file <equipment-md>` / `sscard.py` / `skcard.py` — print the datamined card for an equipment piece / super soul / skill

## Answering game questions — lookup order

1. **`content/<collection>/<slug>.md`** — the audited, authoritative layer. Frontmatter holds structured values (prices, drop %, stats); body holds obtain chains + analysis. Grep here first; the answer usually exists already.
2. **`data-mined/ref/*.json`** — raw datamined reference tables when you need to verify or go deeper:

| Question about… | Look in |
|---|---|
| PQ rewards, drop %, unlock chains | `pq_cards.json` (key = display PQ number), `quests.json`, `pq_map.json` (display # → TMQ qxd id) |
| Equipment stats/prices/race locks | `equipment.json`, `equip_cards.json` (or `tools/eqcard.py`) |
| Skill prices, race locks, how-text | `skills.json` (per cus category; id2 keys msg) |
| Super Soul effects + sources | `supersouls.json` (494 rows incl. placeholders) |
| Character roster internals | `characters.json` (cms codes + variant names) |
| Items, HC figures | `items.json`, `figures.json` |

3. **`data-mined/*.json`** (msg/idb/cus/qxd/cms) — raw extracts; only when ref tables don't cover it. Parsers: `tools/xv2parse.py`, joins: `tools/xv2emit.py`.
4. **Game install**: `D:\SteamLibrary\steamapps\common\DB Xenoverse 2` (cpk layers; data1.cpk = live patch layer; YACpkTool at `tools/yacpk`). Last resort.

### Datamine join rules (violating these caused real bugs)

- idb `name_id/desc_id/how_id` join to the msg row whose **`id` FIELD equals it** — NEVER by row-name suffix (suffixes drift; 467/532 costume rows mismatch). Always go through `ref/*.json`, never ad-hoc joins.
- Reward condition flags: `0`=normal finish, `1`=Ultimate Finish, cond4/cond5 = bonus-condition lanes. Stars = qxd difficulty + 1. idb stat floats ×200 = displayed points.
- **PQ 36 does not exist** (cut quest; board skips 35→37). Quest families: TMQ=PQs, TPQ/CTP=story, BAQ/HLQ=expert missions, TCQ/MST=mentor training/lessons, RBQ/RBD/RBS=raids, CHQ=challenges, LEQ=Frieza's Siege ("Drive Out Frieza's Army!"; Legend Patrol is TPQ), EVT=Festival, GBB=Cross Versus, PRB=Crystal Raid, TNB/TFB=tournaments, TTQ=Hero Colosseum.

## Reading the player's live save (their actual character)

The recipe, offset map, and current-save snapshot for reading the player's encrypted Steam save — which contains personal data (local paths, Steam ID, the save key, character details) — live in **`CLAUDE.local.md`** (gitignored, local-only; never published to the repo). The save-reading utilities themselves are `tools/sav_*.py`.

## Collections (file counts)

equipment 665 · skills 653 · super-souls 323 · parallel-quests 183 · items 152 · characters 75 · raids 68 · story 42 · mentors 33 · dlc 21 · expert-missions 20 · challenges 20 · transformations 14 · glossary 14 · game-modes 13 · guides 9 · patches 6 · time-rifts 5 · races 5 · qq-bangs 5

Mentors (33) are the instructor system; characters are the roster. Guides are the strategy layer (progression-roadmap and male-majin-progression are the flagships). `app/stats/` + `lib/formulas.ts` = the Stats & Leveling page and the shared build math (POINTS_BY_CAP 332→557, per-stat caps 100/125/200, the Whis food chain) — **check `lib/formulas.ts` before stating attribute/cap numbers in content**.

## Site architecture

- `lib/schemas.ts` — zod schema per collection. **`confidence` enum is `confirmed|datamined|community|unverified` — anything else (e.g. `low`) crashes the build.** Standard meta: `asOfVersion`, `lastVerified`, `sources`.
- `lib/content.ts` — loaders + two indexes:
  - `getSlugIndex()` resolves `[[wikilinks]]`. Collection priority (first wins): transformations, races, skills, super-souls, **mentors**, qq-bangs, dlc, parallel-quests, game-modes, guides, **characters**, equipment, items, expert-missions, story, time-rifts, raids, challenges, patches, glossary. Because mentors outrank characters, `[[goku]]` → mentor page; use the **qualified form `[[characters/goku|Goku]]`** for the roster page (every `collection/slug` key exists).
  - `getNameIndex()` — display-name → href map for runtime auto-linking of plain frontmatter fields (via `linkifyPlain`). Includes PQ-number aliases ("PQ 47"), **full PQ titles** (so longest-match wins over short names embedded in them — e.g. the "Die!" soul inside "Daddy! Don't Die!"), glossary aliases, and a manual alias map. `NAME_INDEX_SKIP` blocklists generic words.
- `lib/markdown.ts` — `renderMarkdown` converts wikilinks to md links **before** marked parses (so `|` inside table-cell wikilinks is safe — never write `\|` in a wikilink); unknown targets render as plain text (no dead links); `addHeadingIds` gives h2–h4 slugified ids (TOC anchors). `linkifyPlain` wraps known names in frontmatter-rendered strings.
- `components/ui.tsx` — `<Linked text selfHref/>` and `StatStrip` apply linkifyPlain in templates.
- `app/<collection>/page.tsx` + `[slug]/page.tsx` — listing + detail per collection.
- `tools/autolink.py` — idempotent body-text wikilink inserter (`--dry/--only/--limit`). Case-sensitive, whole-word, longest-first, first occurrence per target per file; protected regions: code spans, existing links, headings, raw HTML blocks. `GENERIC_SKIP` blocklists hazard names ("Die!", "Charge", "Formation!", …). Don't run it broadly without `--dry` first.

## Content conventions (enforced by the user — do not violate)

1. **No edit-history or process narration on pages.** Never "CORRECTED:", "the old page said…", "the audit found…", "(Resolved: …)". Pages read as clean encyclopedia content. Myth-busting framed against COMMUNITY sources is fine ("community guides list X; the game files say Y"). In-universe wording ("Beerus audits five friendships") is fine.
2. **Cite confidence honestly.** `datamined` only for values from game files; community measurements get `community` and are labeled in-text ("community-measured"). Disputed values: present both camps (see `races/majin.md` threshold dispute).
3. **Audit marker**: `lastVerified: "2026-06-10"` or later = page was audited. Worklists = grep for files with older dates.
4. **One file at a time** for content edits; Read before Edit/Write (standing user order — no bulk regex rewrites of prose).
5. **Linking**: body text uses `[[wikilinks]]` (plain `|` labels, even in tables); raw HTML blocks (`<nav class="toc">`, `<div class="callout …">`, `<div class="chart">`) must use plain `<a href>` — markdown doesn't render inside them — and put the closing tag at column 0 (autolink protection). Frontmatter strings need no links; `linkifyPlain` auto-links known names at render time.
6. **Guides UX vocabulary** (CSS in `app/globals.css`): `<nav class="toc">` pill navigation (hrefs = slugified heading text), `<div class="callout tip|warn|info">` with `<span class="callout-label">`, `<div class="chart">` bar graphs (`.bar`/`.bar-label`/`.bar-track`/`.bar-fill good|aura|danger|time`/`.bar-val`, inline `style="width:N%"`), GFM tables. Run `python tools/check_guide_links.py` after editing guides.

## Environment notes

- Windows 11; global shell rules in the user-level CLAUDE.md apply. **Never pass backslash-heavy regex/python via bash heredoc** — a PreToolUse hook can mangle backslashes and has corrupted files once; Write a script to `tools/` and run it.
- The dev server holds file locks rarely; builds are safe alongside it.

## Status / roadmap

- Datamine, gap-fill, per-page audit (all 20 collections), cross-linking, and the guides overhaul are **complete**.
- **Next phase (user-gated, do NOT start unprompted): smart search integration.** Wait for the user's explicit green light.
