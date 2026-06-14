# Dragon Ball Xenoverse 2 — Knowledge Wiki

A dual-purpose knowledge base for **Dragon Ball Xenoverse 2** (final-DLC era, 2026): a fast, human-readable wiki **and** a structured, AI-queryable corpus, built from a single content-as-data source.

Every fact lives in typed Markdown + frontmatter under `content/`; the Next.js site (and any AI layer) are both renderers of that same data. The dataset has been audited against the game's own files — values marked `confidence: datamined` come from the game data, not community folklore.

> **Unofficial fan project.** Not affiliated with or endorsed by Bandai Namco. *Dragon Ball* and *Xenoverse* are trademarks of their respective owners; game data and names belong to them. All wiki prose is original work.

## What's inside

- **~2,326 content pages** across 20 collections — equipment, skills, super souls, parallel quests, items, characters, raids, story, mentors, DLC, expert missions, challenges, transformations, glossary, game modes, guides, patches, time rifts, races, QQ bangs.
- **Provenance on every page** — `confidence` (`confirmed` / `datamined` / `community` / `unverified`), `asOfVersion`, `lastVerified`, and `sources`.
- **Strategy guides** plus shared build math (`lib/formulas.ts` + the Stats & Leveling page).
- A full audit report: [`AUDIT-2026-06-14.md`](AUDIT-2026-06-14.md).

## Tech stack

- **Next.js 16** (App Router) — static export, ~2,336 prerendered pages.
- **Markdown + frontmatter** content, validated by **Zod** schemas (`lib/schemas.ts`) — bad data fails the build.
- Obsidian-style `[[wikilinks]]` resolved at build time (`lib/content.ts`, `lib/markdown.ts`).

## Getting started

```bash
npm install
npm run dev      # dev server at http://localhost:3000
npm run build    # static build (~2,336 pages)
```

## Repo layout

| Path | What |
|---|---|
| `content/` | the wiki — one Markdown file per entity, grouped by collection |
| `lib/` | content loaders, Zod schemas, markdown/wikilink rendering, build-math formulas |
| `app/` | Next.js routes (a listing + detail page per collection) |
| `components/` | shared UI |
| `tools/` | Python utilities (datamine join + card printers, link checker, generators) |
| `research/` | source research briefs |
| `PLAN.md` | project plan / vision |

## A note on the datamined data

The raw extracted game data (`data-mined/`) and the third-party extraction binary (`tools/yacpk/`) are **not included** in this repository — they're raw commercial game assets. The site does not need them; it builds entirely from `content/`. The Python verification tools (`tools/eqcard.py`, `sscard.py`, `skcard.py`, …) require a local datamine extraction to run.

## License

No license is currently specified (all rights reserved by default). The wiki prose is original; game facts and names belong to Bandai Namco.
