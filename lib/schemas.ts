import { z } from "zod";

/**
 * Version/provenance metadata mixed into every fact-bearing entity.
 * Spread as a raw shape (not a ZodObject) so it composes cleanly under Zod 4.
 */
const versionMetaShape = {
  asOfVersion: z.string().optional(),
  asOfDate: z.string().optional(),
  lastVerified: z.string().optional(),
  confidence: z
    .enum(["confirmed", "datamined", "community", "unverified"])
    // Conservative default: a page that omits confidence reads as unverified rather
    // than silently claiming community-level certainty. (Every file currently sets it.)
    .default("unverified"),
  sources: z.array(z.string()).default([]),
};

const changeEntry = z.object({
  version: z.string(),
  date: z.string().optional(),
  change: z.string(),
});

export const transformationSchema = z.object({
  slug: z.string(),
  name: z.string(),
  category: z
    .enum(["saiyan", "universal", "race-exclusive", "cast-exclusive"])
    .default("universal"),
  kiCost: z.number().nullable().default(null),
  races: z.array(z.string()).default([]),
  // Damage / defense modifiers, stored as percentages (e.g. 25 = +25%).
  strikeAtk: z.number().default(0),
  blastAtk: z.number().default(0),
  strikeDef: z.number().default(0),
  blastDef: z.number().default(0),
  basicAtk: z.number().optional(),
  speed: z.number().optional(),
  resourceModel: z
    .enum(["none", "ki-gated", "ki-drain", "stamina-drain", "ki-consume"])
    .default("ki-gated"),
  drainPerSec: z.number().optional(),
  stages: z.array(z.string()).default([]),
  unlock: z.string().optional(),
  tier: z.enum(["S", "A", "B", "C", "situational"]).optional(),
  drawbacks: z.string().optional(),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

const raceStatLine = z.object({
  gender: z.string(),
  baseHP: z.number().optional(),
  basicAttack: z.number().optional(),
  basicKiBlast: z.number().optional(),
  strikeSuper: z.number().optional(),
  kiSuper: z.number().optional(),
  groundSpeed: z.number().optional(),
  airSpeed: z.number().optional(),
});

export const raceSchema = z.object({
  slug: z.string(),
  name: z.string(),
  genders: z.array(z.string()).default([]),
  passive: z.string().optional(),
  traits: z.array(z.string()).default([]),
  strengths: z.array(z.string()).default([]),
  weaknesses: z.array(z.string()).default([]),
  statTendencies: z.string().optional(),
  genderStats: z.array(raceStatLine).default([]),
  passiveDetails: z.array(z.object({ effect: z.string(), value: z.string() })).default([]),
  transformations: z.array(z.string()).default([]),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export const skillSchema = z.object({
  slug: z.string(),
  name: z.string(),
  class: z.enum(["super", "ultimate", "evasive"]),
  element: z.enum(["strike", "ki", "none"]).default("none"),
  kiCost: z.number().nullable().default(null),
  staminaCost: z.number().nullable().optional(),
  damage: z.string().optional(),
  hits: z.number().nullable().optional(),
  mechanics: z.string().optional(),
  source: z.string().optional(),
  mentor: z.string().optional(),
  dlc: z.string().optional(),
  properties: z.array(z.string()).default([]),
  tier: z.enum(["S", "A", "B", "C", "situational"]).optional(),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export const superSoulSchema = z.object({
  slug: z.string(),
  name: z.string(),
  character: z.string().optional(),
  effect: z.string(),
  magnitude: z.string().default("-"),
  trigger: z.string().optional(),
  sideEffects: z.string().optional(),
  source: z.string().optional(),
  buildUse: z.string().optional(),
  tier: z.enum(["S", "A", "B", "C", "situational"]).optional(),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export const mentorSchema = z.object({
  slug: z.string(),
  name: z.string(),
  skillsTaught: z.array(z.string()).default([]),
  dualUltimate: z.string().optional(),
  dlc: z.string().optional(),
  startingMentor: z.boolean().default(false),
  teaches: z.string().optional(),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export const qqBangSchema = z.object({
  slug: z.string(),
  name: z.string(),
  stats: z.object({
    health: z.number().default(0),
    ki: z.number().default(0),
    stamina: z.number().default(0),
    basic: z.number().default(0),
    strike: z.number().default(0),
    blast: z.number().default(0),
  }),
  stars: z.number().optional(),
  recipe: z.array(z.string()).default([]),
  buildUse: z.string().optional(),
  tier: z.enum(["S", "A", "B", "C", "situational"]).optional(),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export type Transformation = z.infer<typeof transformationSchema>;
export type Race = z.infer<typeof raceSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type SuperSoul = z.infer<typeof superSoulSchema>;
export const dlcSchema = z.object({
  slug: z.string(),
  name: z.string(),
  releaseDate: z.string(),
  order: z.number(),
  type: z.enum(["paid", "free", "preorder"]).default("paid"),
  era: z.string().optional(),
  characters: z.array(z.string()).default([]),
  adds: z.array(z.string()).default([]),
  upcoming: z.boolean().default(false),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export const patchNoteSchema = z.object({
  slug: z.string(),
  version: z.string(),
  releaseDate: z.string(),
  order: z.number(),
  headline: z.string().optional(),
  type: z.enum(["launch", "major", "balance", "content"]).default("content"),
  levelCap: z.number().optional(),
  changes: z.array(z.string()).default([]),
  summary: z.string().optional(),
  ...versionMetaShape,
});

export const parallelQuestSchema = z.object({
  slug: z.string(),
  number: z.number(),
  name: z.string(),
  stars: z.number().optional(),
  enemies: z.array(z.string()).default([]),
  rewards: z.array(z.string()).default([]),
  ultimateFinish: z.string().optional(),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export type Mentor = z.infer<typeof mentorSchema>;
export type QQBang = z.infer<typeof qqBangSchema>;
export type DLC = z.infer<typeof dlcSchema>;
export const gameModeSchema = z.object({
  slug: z.string(),
  name: z.string(),
  category: z.enum(["story", "farming", "co-op", "minigame", "pvp", "hub"]).default("farming"),
  players: z.string().optional(),
  access: z.string().optional(),
  rewards: z.array(z.string()).default([]),
  summary: z.string().optional(),
  ...versionMetaShape,
});

export const guideSchema = z.object({
  slug: z.string(),
  title: z.string(),
  category: z.enum(["pvp", "pve", "build", "tier-list", "tech", "progression"]).default("build"),
  summary: z.string().optional(),
  ...versionMetaShape,
});

export const glossaryTermSchema = z.object({
  slug: z.string(),
  term: z.string(),
  definition: z.string(),
  aliases: z.array(z.string()).default([]),
  category: z.string().optional(),
  ...versionMetaShape,
});

export type PatchNote = z.infer<typeof patchNoteSchema>;
export type ParallelQuest = z.infer<typeof parallelQuestSchema>;
const characterVariation = z.object({
  rosterName: z.string(),
  origin: z.string(),
  source: z.string(),
});

export const characterSchema = z.object({
  slug: z.string(),
  name: z.string(),
  variations: z.array(characterVariation).default([]),
  origins: z.array(z.string()).default([]),
  packs: z.array(z.string()).default([]),
  inBaseGame: z.boolean().default(false),
  summary: z.string().optional(),
  ...versionMetaShape,
});

export type GameMode = z.infer<typeof gameModeSchema>;
export type Guide = z.infer<typeof guideSchema>;
export type GlossaryTerm = z.infer<typeof glossaryTermSchema>;
export type Character = z.infer<typeof characterSchema>;

const equipStats = z.object({
  health: z.number().nullable().optional(),
  ki: z.number().nullable().optional(),
  stamina: z.number().nullable().optional(),
  basic: z.number().nullable().optional(),
  strike: z.number().nullable().optional(),
  blast: z.number().nullable().optional(),
});

export const equipmentSchema = z.object({
  slug: z.string(),
  name: z.string(),
  slot: z.string().default("set"),
  set: z.string().optional(),
  stats: equipStats.optional(),
  race: z.string().optional(),
  source: z.string().optional(),
  summary: z.string().optional(),
  ...versionMetaShape,
});

export const itemSchema = z.object({
  slug: z.string(),
  name: z.string(),
  category: z.string().default("Item"),
  effect: z.string().optional(),
  source: z.string().optional(),
  ...versionMetaShape,
});

export type Equipment = z.infer<typeof equipmentSchema>;
export type Item = z.infer<typeof itemSchema>;

export const expertMissionSchema = z.object({
  slug: z.string(),
  name: z.string(),
  order: z.number(),
  internal: z.string().optional(),
  stars: z.number().optional(),
  level: z.number().optional(),
  timeLimitMin: z.number().optional(),
  players: z.string().optional(),
  enemies: z.array(z.string()).default([]),
  zeni: z.number().optional(),
  ultZeni: z.number().optional(),
  tpOnce: z.number().optional(),
  rewards: z.array(z.string()).default([]),
  unlock: z.string().optional(),
  dlc: z.string().optional(),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export const storyChapterSchema = z.object({
  slug: z.string(),
  name: z.string(),
  order: z.number(),
  arc: z.string().optional(),
  internalPrefix: z.string().optional(),
  quests: z.array(z.string()).default([]),
  rewards: z.array(z.string()).default([]),
  unlocks: z.array(z.string()).default([]),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export const timeRiftSchema = z.object({
  slug: z.string(),
  name: z.string(),
  location: z.string().optional(),
  system: z.string().optional(),
  quests: z.array(z.string()).default([]),
  rewards: z.array(z.string()).default([]),
  unlocks: z.array(z.string()).default([]),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export const raidSchema = z.object({
  slug: z.string(),
  name: z.string(),
  boss: z.string().optional(),
  internal: z.string().optional(),
  generation: z.enum(["raid-event", "raid-quest", "special"]).default("raid-quest"),
  hasLite: z.boolean().default(false),
  rewards: z.array(z.string()).default([]),
  summary: z.string().optional(),
  changeHistory: z.array(changeEntry).default([]),
  ...versionMetaShape,
});

export const challengeSchema = z.object({
  slug: z.string(),
  name: z.string(),
  order: z.number(),
  stars: z.number().optional(),
  objective: z.string().optional(),
  rewards: z.array(z.string()).default([]),
  summary: z.string().optional(),
  ...versionMetaShape,
});

export type ExpertMission = z.infer<typeof expertMissionSchema>;
export type StoryChapter = z.infer<typeof storyChapterSchema>;
export type TimeRift = z.infer<typeof timeRiftSchema>;
export type Raid = z.infer<typeof raidSchema>;
export type Challenge = z.infer<typeof challengeSchema>;
