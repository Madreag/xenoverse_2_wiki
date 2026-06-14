import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import {
  transformationSchema,
  raceSchema,
  skillSchema,
  superSoulSchema,
  mentorSchema,
  qqBangSchema,
  dlcSchema,
  patchNoteSchema,
  parallelQuestSchema,
  gameModeSchema,
  guideSchema,
  glossaryTermSchema,
  characterSchema,
  equipmentSchema,
  itemSchema,
  expertMissionSchema,
  storyChapterSchema,
  timeRiftSchema,
  raidSchema,
  challengeSchema,
} from "./schemas";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type WithBody<T> = T & { body: string };

// In a production/static build the content is immutable, so parse each collection
// once and reuse it — every detail page otherwise reloads its whole collection
// (generateMetadata + Page both call getXxx → getXxxs), an O(n^2) build hotspot
// over the 600+ file dirs. Disabled in dev so live content edits still hot-reload.
const _collectionCache = new Map<string, unknown[]>();
const CACHE_COLLECTIONS = process.env.NODE_ENV === "production";

function loadCollection<S extends z.ZodTypeAny>(
  dir: string,
  schema: S,
): WithBody<z.infer<S>>[] {
  if (CACHE_COLLECTIONS) {
    const cached = _collectionCache.get(dir);
    if (cached) return (cached as WithBody<z.infer<S>>[]).slice();
  }
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  const result = fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(full, file), "utf8");
      const { data, content } = matter(raw);
      const slug = (data.slug as string) ?? file.replace(/\.md$/, "");
      try {
        const parsed = schema.parse({ ...data, slug }) as Record<string, unknown>;
        return { ...parsed, body: content.trim() } as WithBody<z.infer<S>>;
      } catch (err) {
        throw new Error(
          `Content validation failed for content/${dir}/${file}: ${
            err instanceof Error ? err.message : String(err)
          }`,
        );
      }
    });
  if (CACHE_COLLECTIONS) {
    _collectionCache.set(dir, result);
    return result.slice();
  }
  return result;
}

export function getTransformations() {
  return loadCollection("transformations", transformationSchema).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function getTransformation(slug: string) {
  return getTransformations().find((t) => t.slug === slug);
}

export function getRaces() {
  return loadCollection("races", raceSchema).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function getRace(slug: string) {
  return getRaces().find((r) => r.slug === slug);
}

export function getSkills() {
  return loadCollection("skills", skillSchema).sort((a, b) => a.name.localeCompare(b.name));
}

export function getSkill(slug: string) {
  return getSkills().find((s) => s.slug === slug);
}

export function getSuperSouls() {
  return loadCollection("super-souls", superSoulSchema).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function getSuperSoul(slug: string) {
  return getSuperSouls().find((s) => s.slug === slug);
}

export function getMentors() {
  return loadCollection("mentors", mentorSchema).sort((a, b) => a.name.localeCompare(b.name));
}

export function getMentor(slug: string) {
  return getMentors().find((m) => m.slug === slug);
}

export function getQQBangs() {
  return loadCollection("qq-bangs", qqBangSchema).sort((a, b) => a.name.localeCompare(b.name));
}

export function getQQBang(slug: string) {
  return getQQBangs().find((q) => q.slug === slug);
}

export function getDLCs() {
  return loadCollection("dlc", dlcSchema).sort((a, b) => a.order - b.order);
}

export function getDLC(slug: string) {
  return getDLCs().find((d) => d.slug === slug);
}

export function getPatchNotes() {
  return loadCollection("patches", patchNoteSchema).sort((a, b) => b.order - a.order);
}

export function getPatchNote(slug: string) {
  return getPatchNotes().find((p) => p.slug === slug);
}

export function getParallelQuests() {
  return loadCollection("parallel-quests", parallelQuestSchema).sort((a, b) => a.number - b.number);
}

export function getParallelQuest(slug: string) {
  return getParallelQuests().find((q) => q.slug === slug);
}

export function getGameModes() {
  return loadCollection("game-modes", gameModeSchema).sort((a, b) => a.name.localeCompare(b.name));
}

export function getGameMode(slug: string) {
  return getGameModes().find((g) => g.slug === slug);
}

export function getGuides() {
  return loadCollection("guides", guideSchema).sort((a, b) => a.title.localeCompare(b.title));
}

export function getGuide(slug: string) {
  return getGuides().find((g) => g.slug === slug);
}

export function getGlossary() {
  return loadCollection("glossary", glossaryTermSchema).sort((a, b) =>
    a.term.localeCompare(b.term),
  );
}

export function getGlossaryTerm(slug: string) {
  return getGlossary().find((t) => t.slug === slug);
}

export function getCharacters() {
  return loadCollection("characters", characterSchema).sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function getCharacter(slug: string) {
  return getCharacters().find((c) => c.slug === slug);
}

export function getEquipment() {
  return loadCollection("equipment", equipmentSchema).sort((a, b) => a.name.localeCompare(b.name));
}

export function getEquipmentPiece(slug: string) {
  return getEquipment().find((e) => e.slug === slug);
}

export function getItems() {
  return loadCollection("items", itemSchema).sort((a, b) => a.name.localeCompare(b.name));
}

export function getItem(slug: string) {
  return getItems().find((i) => i.slug === slug);
}

export function getExpertMissions() {
  return loadCollection("expert-missions", expertMissionSchema).sort((a, b) => a.order - b.order);
}

export function getExpertMission(slug: string) {
  return getExpertMissions().find((x) => x.slug === slug);
}

export function getStoryChapters() {
  return loadCollection("story", storyChapterSchema).sort((a, b) => a.order - b.order);
}

export function getStoryChapter(slug: string) {
  return getStoryChapters().find((x) => x.slug === slug);
}

export function getTimeRifts() {
  return loadCollection("time-rifts", timeRiftSchema).sort((a, b) => a.name.localeCompare(b.name));
}

export function getTimeRift(slug: string) {
  return getTimeRifts().find((x) => x.slug === slug);
}

export function getRaids() {
  return loadCollection("raids", raidSchema).sort((a, b) => a.name.localeCompare(b.name));
}

export function getRaid(slug: string) {
  return getRaids().find((x) => x.slug === slug);
}

export function getChallenges() {
  return loadCollection("challenges", challengeSchema).sort((a, b) => a.order - b.order);
}

export function getChallenge(slug: string) {
  return getChallenges().find((x) => x.slug === slug);
}

export function normalizeSlug(s: string): string {
  // Match the file-slug / heading-id rule (see markdown.ts addHeadingIds): lower-case
  // and collapse every run of non-alphanumerics to a single hyphen, so a wikilink
  // written with a spaced or punctuated title resolves the same as its slug form.
  // Identical to the old space-only behavior for already-slug-form targets.
  return s
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * slug/alias -> canonical href, built once across every collection so that
 * Obsidian-style [[wikilinks]] in content resolve to real pages.
 */
let _slugIndex: Map<string, { href: string; label: string }> | null = null;

export function getSlugIndex() {
  if (_slugIndex) return _slugIndex;
  const m = new Map<string, { href: string; label: string }>();
  const add = (items: { slug: string }[], prefix: string, label: (i: never) => string) => {
    for (const i of items) {
      if (!m.has(i.slug)) m.set(i.slug, { href: `${prefix}/${i.slug}`, label: label(i as never) });
      // collection-qualified key (e.g. [[characters/goku]]) bypasses cross-collection shadowing
      const qualified = `${prefix.slice(1)}/${i.slug}`;
      if (!m.has(qualified)) m.set(qualified, { href: `${prefix}/${i.slug}`, label: label(i as never) });
    }
  };
  add(getTransformations(), "/transformations", (i: { name: string }) => i.name);
  add(getRaces(), "/races", (i: { name: string }) => i.name);
  add(getSkills(), "/skills", (i: { name: string }) => i.name);
  add(getSuperSouls(), "/super-souls", (i: { name: string }) => i.name);
  add(getMentors(), "/mentors", (i: { name: string }) => i.name);
  add(getQQBangs(), "/qq-bangs", (i: { name: string }) => i.name);
  add(getDLCs(), "/dlc", (i: { name: string }) => i.name);
  add(getParallelQuests(), "/parallel-quests", (i: { name: string }) => i.name);
  add(getGameModes(), "/game-modes", (i: { name: string }) => i.name);
  add(getGuides(), "/guides", (i: { title: string }) => i.title);
  add(getCharacters(), "/characters", (i: { name: string }) => i.name);
  add(getEquipment(), "/equipment", (i: { name: string }) => i.name);
  add(getItems(), "/items", (i: { name: string }) => i.name);
  add(getExpertMissions(), "/expert-missions", (i: { name: string }) => i.name);
  add(getStoryChapters(), "/story", (i: { name: string }) => i.name);
  add(getTimeRifts(), "/time-rifts", (i: { name: string }) => i.name);
  add(getRaids(), "/raids", (i: { name: string }) => i.name);
  add(getChallenges(), "/challenges", (i: { name: string }) => i.name);
  add(getPatchNotes(), "/patches", (i: { version: string }) => i.version);
  for (const t of getGlossary()) {
    if (!m.has(t.slug)) m.set(t.slug, { href: `/glossary#${t.slug}`, label: t.term });
    if (!m.has(`glossary/${t.slug}`))
      m.set(`glossary/${t.slug}`, { href: `/glossary#${t.slug}`, label: t.term });
    for (const a of t.aliases) {
      const k = normalizeSlug(a);
      if (!m.has(k)) m.set(k, { href: `/glossary#${t.slug}`, label: t.term });
    }
  }
  _slugIndex = m;
  return m;
}

/**
 * display-name -> href, for auto-linking page-name mentions inside plain
 * frontmatter fields (reward lists, skill lists, unlock chains, summaries).
 * Same collection priority as getSlugIndex; characters resolve to their own
 * pages (not the mentor that shadows their bare slug).
 */
let _nameIndex: Map<string, string> | null = null;

const NAME_INDEX_SKIP = new Set([
  "Scale",
  "Uniform",
  "Milk",
  "Mushroom",
  "Carrot",
  "Lettuce",
  "Gift",
  "Level",
  "Charge",
  "Formation!",
  "Time Patroller",
  "Base",
  "Story",
  "Prologue",
  "Interlude",
  "Transformation", // generic word; the awoken-skill glossary alias must not auto-link it
  "Die!", // super soul; collides inside quest titles (PQ 47 "Daddy! Don't Die!")
]);

export function getNameIndex(): Map<string, string> {
  if (_nameIndex) return _nameIndex;
  const m = new Map<string, string>();
  const put = (name: string | undefined, href: string) => {
    if (!name) return;
    const n = name.trim();
    if (n.length < 3 && n !== "Fu") return;
    if (NAME_INDEX_SKIP.has(n)) return;
    if (!m.has(n)) m.set(n, href);
  };
  for (const t of getTransformations()) put(t.name, `/transformations/${t.slug}`);
  for (const r of getRaces()) {
    put(r.name, `/races/${r.slug}`);
    put(r.name.replace(/\s*\(.*?\)\s*$/, ""), `/races/${r.slug}`);
  }
  for (const c of getCharacters()) {
    put(c.name, `/characters/${c.slug}`);
    for (const v of c.variations) put(v.rosterName, `/characters/${c.slug}`);
  }
  for (const s of getSkills()) put(s.name, `/skills/${s.slug}`);
  for (const s of getSuperSouls()) put(s.name, `/super-souls/${s.slug}`);
  for (const i of getItems()) put(i.name, `/items/${i.slug}`);
  for (const e of getEquipment()) put(e.name, `/equipment/${e.slug}`);
  for (const d of getDLCs()) put(d.name, `/dlc/${d.slug}`);
  for (const x of getExpertMissions()) put(x.name, `/expert-missions/${x.slug}`);
  for (const s of getStoryChapters()) put(s.name, `/story/${s.slug}`);
  for (const t of getTimeRifts()) put(t.name, `/time-rifts/${t.slug}`);
  for (const r of getRaids()) put(r.name, `/raids/${r.slug}`);
  for (const c of getChallenges()) put(c.name, `/challenges/${c.slug}`);
  for (const g of getGameModes()) {
    put(g.name, `/game-modes/${g.slug}`);
    put(g.name.replace(/\s*\(.*?\)\s*$/, ""), `/game-modes/${g.slug}`);
  }
  for (const g of getGuides()) put(g.title, `/guides/${g.slug}`);
  for (const q of getQQBangs()) put(q.name, `/qq-bangs/${q.slug}`);
  for (const m2 of getMentors()) put(m2.name, `/mentors/${m2.slug}`);
  for (const p of getPatchNotes()) put(p.version, `/patches/${p.slug}`);
  for (const q of getParallelQuests()) {
    const n = q.number;
    if (typeof n === "number") {
      put(`PQ ${n}`, `/parallel-quests/${q.slug}`);
      put(`Parallel Quest ${n}`, `/parallel-quests/${q.slug}`);
    }
    // full quest titles too: longest-match-first then links the whole quoted
    // title rather than a shorter page name embedded in it (e.g. the "Die!"
    // Super Soul inside PQ 47 "Daddy! Don't Die!")
    put(q.name, `/parallel-quests/${q.slug}`);
  }
  for (const t of getGlossary()) {
    put(t.term, `/glossary#${t.slug}`);
    for (const a of t.aliases) put(a, `/glossary#${t.slug}`);
  }
  // common shorthand aliases
  const alias: Record<string, string> = {
    "Majin Buu": "/characters/buu",
    "Mr. Satan": "/characters/hercule",
    Chronoa: "/characters/supreme-kai-of-time",
    "Future Trunks": "/characters/trunks",
    SSGSS: "/transformations/super-saiyan-blue",
    "Super Saiyan Blue": "/transformations/super-saiyan-blue",
    "SSGSS Evolved": "/transformations/super-saiyan-blue-evolved",
    "Golden Form": "/transformations/turn-golden",
    "Crystal Raid": "/game-modes/crystal-raids",
    "Crystal Raids": "/game-modes/crystal-raids",
    "Expert Mission": "/game-modes/expert-missions",
    "Buu's House": "/time-rifts/buus-house",
    "Majin Buu's House": "/time-rifts/buus-house",
    "Guru's House": "/time-rifts/gurus-house",
    "Frieza's Spaceship": "/time-rifts/friezas-spaceship",
    "Hercule's House": "/time-rifts/hercules-house",
    "Capsule Corp": "/time-rifts/capsule-corp",
  };
  for (const [k, v] of Object.entries(alias)) if (!m.has(k)) m.set(k, v);
  _nameIndex = m;
  return m;
}
