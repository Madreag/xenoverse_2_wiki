/**
 * Single source of truth for "what patch are we documenting".
 *
 * The game has shipped ~9.5 years of updates (2016 -> 2026), so currency is a
 * first-class concern: every entity carries `lastVerified`/`asOfVersion`, and the
 * UI flags anything that looks stale relative to CURRENT_VERSION.
 */
export const CURRENT_VERSION = {
  patch: "1.25.x",
  era: "Future Saga (Chapter 3)",
  releaseDate: "2025-10-30",
  levelCap: 180,
  attributePoints: 557,
  perStatCap: 200,
  maxKiBars: 15,
  nextDlc: "Future Saga Chapter 4 — Summer 2026 (final DLC)",
  sequel: "Dragon Ball Xenoverse 3 — announced Apr 2026, releasing 2027",
} as const;

/** Entities not re-verified within this many days are surfaced as "may be outdated". */
export const STALE_AFTER_DAYS = 540;

export function daysSince(dateISO?: string): number | null {
  if (!dateISO) return null;
  const then = new Date(dateISO).getTime();
  if (Number.isNaN(then)) return null;
  return Math.floor((Date.now() - then) / 86_400_000);
}

// Note: under static export this is evaluated at BUILD time and frozen into the
// HTML, so "may be outdated" badges advance on each rebuild, not continuously.
export function isStale(lastVerified?: string): boolean {
  const d = daysSince(lastVerified);
  return d === null ? true : d > STALE_AFTER_DAYS;
}
