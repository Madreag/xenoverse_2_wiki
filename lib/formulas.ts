/**
 * Core build math, kept in one place so the Stats page and the (upcoming)
 * Build Planner share the same numbers. The attribute-growth / points-by-cap /
 * per-stat-cap tables are NOT in the game's datamined files, so these are
 * community-compiled values (source: dbxv2.fandom.com/wiki/Attributes) — surface
 * them as community-sourced, not datamined.
 */

/** Total allocatable attribute points by level cap (official Fandom table). */
export const POINTS_BY_CAP = [
  { cap: 80, points: 332 },
  { cap: 99, points: 375 },
  { cap: 120, points: 422 },
  { cap: 140, points: 467 },
  { cap: 160, points: 512 },
  { cap: 180, points: 557 },
] as const;

/** Per-stat cap progression (unlocked per-character). */
export const PER_STAT_CAPS = [
  { cap: 100, how: "Default ceiling." },
  { cap: 125, how: "Guru's questline (Namekian Time Rift)." },
  { cap: 200, how: "Reach Lv 99, then feed Whis a Parfait (100,000 Zeni)." },
] as const;

/**
 * Whis food → level-cap unlock chain. Each FOOD gift costs 100,000 Zeni; the 180
 * cap is a quest unlock (defeat Time Patroller Ace), not a food. The 99 cap is the
 * Guru's House questline raise, not a Whis food — and the Parfait (gifted to Whis
 * at Lv 99) unlocks the 200 per-stat cap, which lives in PER_STAT_CAPS, not here.
 */
export const WHIS_CHAIN = [
  { food: "Tempura", cap: 120 },
  { food: "Sushi", cap: 140 },
  { food: "Octopus Balls", cap: 160 },
  { food: "(Quest: defeat Time Patroller Ace)", cap: 180 },
] as const;

/** Damage bonus from an attack stat (Basic / Strike / Ki Blast): +0.1% per point. */
export function damageBonusPct(points: number): number {
  return Math.round(points * 0.1 * 100) / 100;
}

/** The six allocatable attributes. */
export const ATTRIBUTES = [
  {
    name: "Health",
    governs: "Total damage you can take before being KO'd.",
    note: "Shallow per-point curve — generally the weakest investment; only maxed on Majin/Namekian tanks.",
  },
  {
    name: "Ki",
    governs: "Energy for Supers, Ultimates, and most transformations (1 bar = 100 Ki).",
    note: "~42 points per bar (legacy); raised to a 1,500 Ki / 15-bar cap at Lv 120+.",
  },
  {
    name: "Stamina",
    governs: "Movement & defense — dashing, Burst Dash, Vanish, Evasives, guarding (1 bar = 100).",
    note: "⚠ More max Stamina = LONGER to refill after a Stamina Break (fixed regen rate). Over-investing is a trap.",
  },
  {
    name: "Basic Attacks",
    governs: "Melee combo, basic Ki blast, and grab damage.",
    note: "+0.1% per point → +12.5% at 125, +20% at the 200 cap.",
  },
  {
    name: "Strike Supers",
    governs: "All strike-type Supers, Ultimates, and Evasives.",
    note: "+0.1% per point → +12.5% at 125, +20% at the 200 cap.",
  },
  {
    name: "Ki Blast Supers",
    governs: "All ki-type Supers, Ultimates, and Evasives.",
    note: "+0.1% per point → +12.5% at 125, +20% at the 200 cap.",
  },
] as const;
