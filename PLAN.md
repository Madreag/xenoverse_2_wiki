# Dragon Ball Xenoverse 2 — Knowledge Platform
**Project Plan** · drafted 2026-06-08 · status: awaiting directional sign-off

---

## 1. Vision

One knowledge base about DBXV2 that serves **two audiences from a single source of truth**:

- **Humans** — a fast, fun, low-click wiki with smart search, rich entity databases, and interactive tools (build planner, damage calculator).
- **AI agents** — a structured + raw knowledge layer (JSON API, `llms.txt`, MCP server, RAG corpus) so an agent can answer any question, plan builds, and reason with *more* context than a human reader is shown.

**Core principle — content-as-data.** Every fact lives in typed Markdown + frontmatter. The website and the AI layer are both *renderers* of that data; neither is the "primary" copy. This keeps the human and AI experiences permanently in sync and makes the whole thing diffable, reviewable, and AI-editable.

**Why now:** XV2 is closing out — **Future Saga Chapter 4 (Summer 2026) is the final DLC**, and **Xenoverse 3 is announced for 2027**. The content set is stabilizing, so a comprehensive wiki can approach *completeness* rather than chasing a moving target, while also becoming the natural home for XV3 coverage later.

---

## 2. Identity & Theme — "The Scroll of Eternity"

In-fiction, all of history is recorded on the **Scroll of Eternity** inside the **Time Vault**, guarded by the Supreme Kai of Time; distortions make it glow red. That is a perfect metaphor for a total-knowledge wiki **plus** an AI that "reads the scroll."

- Site identity themed around the **Time Vault / Scroll of Eternity**.
- On-site **AI assistant** ("Ask the Scroll") = the AI layer pointed back at the human UI — answers any question, cites pages, can draft builds.
- Visual language: deep space-time blues/purples, ki-energy accents, scroll/time motifs — energetic but fast and accessible (performance and a11y are non-negotiable).

*(Name is a placeholder; alternatives: Conton Codex, XenoCodex, Time Patrol Archive.)*

---

## 3. Recommended Architecture

```
                    ┌─────────────────────────────────────────┐
                    │  SOURCE OF TRUTH — typed Markdown/MDX     │
                    │  every entity = frontmatter + prose       │
                    │  (races, stats, skills, transformations,  │
                    │   QQ bangs, super souls, mentors, PQs,    │
                    │   DLC, patches, builds, glossary, lore)   │
                    │  + RAW corpus (research, scrapes, dumps)  │
                    └───────────────────┬───────────────────────┘
              ┌─────────────────────────┴──────────────────────────┐
              ▼                                                     ▼
   ┌────────────────────────────┐                  ┌──────────────────────────────┐
   │  HUMAN WIKI (Astro)         │                  │  AI / AGENT LAYER             │
   │ • ⌘K command-palette search │                  │ • /llms.txt + /llms-full.txt  │
   │ • faceted entity databases  │                  │ • per-page .md & .json        │
   │ • build planner (React)     │                  │ • static JSON API             │
   │ • damage calculator         │                  │ • MCP server (search, get_*,  │
   │ • cross-linked pages        │                  │   compare, plan_build tools)  │
   │ • "Ask the Scroll" assistant│◄─────────────────┤ • RAG index over curated+raw  │
   └────────────────────────────┘                  └──────────────────────────────┘
```

**Two corpora inside the source of truth:**
- **Curated layer** — clean, structured facts → human pages + JSON API. Our own prose (not copied).
- **Raw "Vault" layer** — research briefs (already seeded in `/research`), scraped patch notes, datamine sheets, Reddit/guide/video transcripts. Indexed for RAG; gives agents *more* context than the human pages surface. This is the "megainfo space."

---

## 4. Tech Stack (recommended)

| Concern | Choice | Why |
|---|---|---|
| Framework | **Next.js** (App Router, React) | Chosen by user. App-style flexibility for the interactive tools (build planner, calculators) + headroom (saved builds, etc.); reads the markdown vault at build time via a typed content layer |
| Content format | **Markdown + frontmatter** (Obsidian-compatible) | Human-editable, git-diffable, AI-readable; wikilinks for cross-references |
| Schema/validation | **Zod** content schemas | Every entity is typed; bad data fails the build |
| Full-text search | **Pagefind** | Instant static index of the built site, zero infra |
| Smart/semantic search | **Orama** (client-side hybrid) | Natural-language + typo-tolerant; powers ⌘K |
| Interactive tools | React islands | Build planner, calculators, filterable tables |
| Styling | **Tailwind** + small design system | Fast, consistent, themeable |
| AI layer | `llms.txt`, JSON API, **MCP server** (TypeScript SDK), RAG (embeddings + vector store) | First-class agent access |
| Hosting | **Cloudflare Pages / Vercel** (static) + Worker/serverless for MCP+RAG | Free tier sufficient; cheap to scale |
| Repo | Git + GitHub | Versioned content = patch-note-driven history |

**Decision:** Next.js (App Router) chosen. Content is sourced from an Obsidian-compatible markdown vault read at build time (gray-matter + a typed content layer). Astro/SvelteKit were considered; Next.js was selected for app-style flexibility and headroom.

---

## 5. Information Architecture (search-first, low-click)

Top-level sections (each backed by a typed collection):

1. **Getting Started** — new-player guide, controls, combat basics, "how to read this wiki."
2. **Races** — the 5 CaC races, deep dives, passives, stat tendencies.
3. **Stats & Leveling** — the 6 attributes, formulas, caps, the Whis level-up chain.
4. **Skills** (DB) — Super / Ultimate / Evasive, faceted filters (type, element, cost, source, DLC).
5. **Transformations / Awoken Skills** (DB + side-by-side compare) — stat tables, unlock paths.
6. **Equipment** — slots, sets, racial gear.
7. **QQ Bangs** (DB + crafting helper) — system, recipe distributions, ideal spreads.
8. **Super Souls** (DB) — effects, magnitudes, triggers, sources.
9. **Mentors** (DB) — 33 mentors, skills taught, Dual Ultimates, friendship rewards.
10. **Builds** — guides per race + the interactive planner; meta builds (PvP/PvE).
11. **Game Modes** — Story, Parallel Quests, Expert Missions, Raids, Crystal Raids, Hero Colosseum, PvP.
12. **Parallel Quests** (DB) — enemies, drops, Ultimate Finish conditions.
13. **Meta & Strategy** — PvP meta, PvE farming, tier lists, combo/vanish tech, counters.
14. **Economy & Items** — Zeni, TP/STP Medals, shops, Demon Realm Crystals.
15. **DLC & Updates** — full timeline + an interactive "what should I buy?" helper.
16. **Patch Notes** — version history, balance changes (version-tagged).
17. **History & State** — release, sales, reception, current state.
18. **News & Rumors** — XV3, Chapter 4, clearly labeled CONFIRMED / RUMORED / SPECULATION.
19. **Tools** — build planner, damage calculator, QQ Bang odds, unlock checklist.
20. **Glossary & Lore** — terms (vanish, stamina break, zenkai…) + Time Patrol lore.

**Cross-linking is mandatory:** a skill links to mentors who teach it, characters who use it, and builds that run it; a transformation links to compatible races, souls, and counters. Wikilinks in source → graph in the AI layer.

---

## 6. Data Model (the typed entities)

Each becomes a Zod schema + content collection + JSON API resource + MCP-queryable type:

- **Race** — `id, name, genders[], passives[], statTendencies, transformations[], notes`
- **Attribute** — `id, name, governs, scalingFormula, caps, barFormula`
- **Transformation** (Awoken) — `id, name, kiCost, strikeAtk, blastAtk, strikeDef, blastDef, resourceModel, drainPerSec, races[], unlock, tier, drawbacks, notes`
- **Skill** — `id, name, class(super|ultimate|evasive), element(strike|ki|none), cost, properties[], source, mentor?, dlc?`
- **SuperSoul** — `id, name, character, effect, magnitude(S|M|L|XL|XXL), trigger, sideEffects, source, tier`
- **QQBang** — `id, statSpread{6}, stars, recipeInputs[], notes` + **Recipe** entities
- **Mentor** — `id, name, skillsTaught[], dualUltimate, friendshipRewards, dlc?, startingMentor`
- **Equipment** — `id, slot, set, statLines, race?`
- **ParallelQuest** — `number, name, stars, enemies[], drops[], ultimateFinish`
- **GameMode** / **Raid** / **ExpertMission** — `id, name, description, access, rewards`
- **DLC** — `number, name, date, type(paid|free), characters[], pqs, skills, notes`
- **PatchNote** — `version, date, changes[]`
- **Build** — `id, race, gender, height, body, allocation{6}, transformation, skills[], qqBang, superSoul, role(pvp|pve), author, rationale`
- **NewsItem** — `title, date, status(confirmed|rumored|speculation), summary, sources[]`
- **GlossaryTerm**, **Character** (roster), **LoreEntry**

**Computed formulas** (verified, power the planner & calculator):
- Damage stat: `+0.1% per point` (cap +20% @ 200).
- Ki/Stamina bars: ~`42 pts = 1 bar` (legacy) / ~`45 pts/bar` high-level; tabulated breakpoints.
- QQ Bang: `+5 per stat × 4 slots`; +5 attack ≈ +6.66% damage (tapers with invested points).
- Transformation multipliers from the datamined table.
- Body: Thick +3% Basic & Strike; Thin +3% Ki Blast. Height: HP/speed tradeoff.
- Super Soul magnitudes: S/M/L/XL/XXL = 5/10/15/20/25%.

---

## 7. Signature UX Features

- **⌘K command palette = primary navigation.** Type a skill, character, or natural-language query ("best saiyan ki build", "how to unlock SSGSS") → jump to a page or trigger an action. This *is* the "central smart search, minimize clicks."
- **Faceted databases** with instant client-side filtering/sorting — no reloads.
- **Build Planner** (centerpiece): race/gender/height/body → spend 557 points → pick transformation + skills + QQ Bang + Super Soul → live computed HP, Ki/Stamina bars, and damage %; **shareable URL**; export to MCP. Doubles as an agent tool.
- **Transformation / build comparison** — side-by-side stat diffs.
- **Damage calculator** — attack stat + transformation + soul + QQ bang → effective multiplier.
- **Unlock checklist** — track transformation/mentor/cap unlocks.
- **Mobile-first, fast, accessible.** Many players check wikis on phone.
- **Version awareness** — content tagged by patch; show "as of v…".

---

## 8. AI / Agent Layer (the differentiator)

> **Decision (2026-06-08):** the primary AI access layer will be delivered as a **Claude Code skill** that operates directly on the markdown vault inside Claude Code — built *after* the site. (When building it, fetch the Claude Code skills docs at https://code.claude.com/docs/en/ first.) The web-facing items below become a **later/optional** phase, not part of the initial site.

1. **`/llms.txt` + `/llms-full.txt`** (llmstxt.org standard) — curated map + full-content dump for agents.
2. **Per-page raw views** — every page available as clean `.md` and `.json` (no chrome) for agent ingestion.
3. **Static JSON API** — `/api/skills.json`, `/api/transformations/{id}.json`, etc. (build-time generated, free to host).
4. **MCP server** — tools like `search(query)`, `get_transformation(id)`, `compare_transformations([])`, `list_skills(filters)`, `plan_build(constraints)`, `get_patch_history(entity)`. Makes the wiki directly usable by Claude/agents for planning.
5. **RAG index** — embeddings over **both** the curated content **and** the raw Vault corpus; exposed via the MCP server / "Ask the Scroll." This is what lets an agent answer beyond what's on the human pages.
6. **Raw Vault corpus** — the `/research` briefs (seeded), plus scheduled scrapes of patch notes / official news / community sources, stored as markdown with provenance frontmatter.

---

## 9. Data Sourcing, Attribution & Freshness

- **Sources:** Fandom (dbxv2 + dragonball), datamines (DemonBoy, TheRechow, Archmage MC), Steam guides, official Bandai/Dragon Ball channels, r/dbxv, key YouTubers (Burcol, Schmelo, Steedoj), XenoFrance.
- **Legal/attribution:** facts (stats, dates, mechanics) aren't copyrightable — store them as structured data and **write our own prose**; never wholesale-copy Fandom text (it's CC-BY-SA; re-derive + cite instead). Maintain a sources list per page.
- **Freshness pipeline:** content in git; an ingestion job pulls patch notes (SteamDB), official news, and community updates into the raw corpus with a human/agent review step before promoting facts into curated entities. Version-tag everything.
- **Reliability flags carried through:** the research briefs already mark CONFIRMED vs community-opinion vs unverified; the schema keeps a `confidence`/`status` field so the UI and agents can distinguish fact from theorycraft.

---

## 10. Roadmap (phased)

**Phase 0 — Foundations.** Repo + Astro scaffold; Tailwind design system + Scroll-of-Eternity theme; Zod schemas for all entities; content-collection wiring; CI build.

**Phase 1 — Core content + templates.** Seed Races, Stats, Transformations, Skills, Super Souls, Mentors from `/research`; build database list + detail page templates; cross-linking.

**Phase 2 — Search & navigation.** ⌘K command palette; Pagefind + Orama; faceted filters; mobile nav.

**Phase 3 — Interactive tools.** Build planner (formulas) + damage calculator + comparison views; shareable URLs.

**Phase 4 — AI layer.** `llms.txt`, JSON API, per-page `.md`/`.json`, MCP server, RAG over curated + raw corpus, "Ask the Scroll."

**Phase 5 — Depth.** Parallel Quests, DLC timeline + buy-helper, patch notes, meta/strategy guides, history, news/rumors, glossary/lore.

**Phase 6 — Polish & deploy.** Performance, SEO, accessibility, analytics, launch; set up freshness pipeline.

---

## 11. Decisions (resolved 2026-06-08)

1. **Framework — Next.js** (App Router, React).
2. **Source of truth — Obsidian-compatible markdown vault** (`content/`), read at build time.
3. **AI layer — a Claude Code skill** operating on the vault, built *after* the site (web-facing llms.txt/API/MCP/RAG deferred to a later optional phase).
4. **First action — build Phase 0 now.**

### 11a. Currency requirement (first-class)
The game has shipped 9.5 years of patches/DLC/balance changes (2016→2026). **Always prioritise the newest, most-current info.** Therefore:
- Every fact-bearing entity carries version metadata: `gameVersion`/`asOfVersion`, `asOfDate`, `lastVerified`, and optional `changeHistory[]`.
- A single **CURRENT_VERSION** constant (the live patch — Future Saga era, ~v1.25.x, Lv180 / 557 pts) drives the UI; entities older than it are flagged as possibly stale ("⚠ last verified …").
- **PatchNote** entities are first-class; entities link to the patches that changed them.
- The UI surfaces **current** values prominently; history is secondary but preserved.
- The build planner uses **current-patch** formulas.

---

## Appendix — Seed Research (in `/research`)

- `00-overview-core-systems.md` — identity, releases, sales, story, races, 6 stats, leveling (557 pts @ Lv180), combat loop.
- `01-skills-transformations.md` — slot system, full Awoken stat table, obtain methods, NOT-CaC flags.
- `02-gear-qqbangs-souls-stats.md` — equipment, QQ Bang mechanics (×4), Super Souls, build math.
- `03-modes-mentors-endgame.md` — story, PQs, Expert Missions, raids, Hero Colosseum, 33-mentor table, TP economy, Conton City, PvP.
- `04-meta-builds-strategy.md` — PvP/PvE meta, per-race builds, tier lists, tech/counters, sourcing creators.
- `05-history-dlc-patches-state.md` — full DLC timeline, free updates, state of game, XV3, reception.
