import { CURRENT_VERSION } from "@/lib/version";
import {
  ATTRIBUTES,
  POINTS_BY_CAP,
  PER_STAT_CAPS,
  WHIS_CHAIN,
  damageBonusPct,
} from "@/lib/formulas";

export const metadata = {
  title: "Stats & Leveling",
  description:
    "How Dragon Ball Xenoverse 2 attributes, leveling, caps, and damage scaling work — current to the latest patch.",
};

export default function Page() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-bold">Stats &amp; Leveling</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          The six attributes, how they scale, and the current Lv {CURRENT_VERSION.levelCap} /{" "}
          {CURRENT_VERSION.attributePoints}-point economy. These are the numbers the Build Planner
          uses.
        </p>
      </header>

      {/* The six attributes */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">The 6 attributes</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {ATTRIBUTES.map((a) => (
            <div key={a.name} className="rounded-xl border border-border bg-surface p-4">
              <h3 className="font-medium text-ki">{a.name}</h3>
              <p className="mt-1 text-sm">{a.governs}</p>
              <p className="mt-1 text-xs text-muted">{a.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Damage scaling */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Damage scaling</h2>
        <p className="text-sm text-muted">
          Each point in a damage stat adds a flat <span className="text-ink">+0.1%</span> (linear, no
          soft cap). Common breakpoints:
        </p>
        <div className="flex flex-wrap gap-2 text-sm">
          {[42, 83, 100, 125, 200].map((p) => (
            <span key={p} className="rounded-lg border border-border bg-surface px-3 py-1">
              {p} pts → <span className="text-aura">+{damageBonusPct(p)}%</span>
            </span>
          ))}
        </div>
      </section>

      {/* Points by cap */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Attribute points by level cap</h2>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-3 py-2">Level cap</th>
                <th className="px-3 py-2 text-right">Total attribute points</th>
              </tr>
            </thead>
            <tbody>
              {POINTS_BY_CAP.map((r) => (
                <tr
                  key={r.cap}
                  className={`border-t border-border ${r.cap === CURRENT_VERSION.levelCap ? "bg-ki/5" : ""}`}
                >
                  <td className="px-3 py-2">
                    Lv {r.cap}
                    {r.cap === CURRENT_VERSION.levelCap && (
                      <span className="ml-2 rounded border border-ki/40 bg-ki/10 px-1.5 py-0.5 text-xs text-ki">
                        current
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted">
          Maxing all six stats at 200 would need 1,200 points — far above {CURRENT_VERSION.attributePoints}
          , so builds are pool-limited and force specialization.
        </p>
      </section>

      {/* Caps + Whis chain */}
      <section className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Per-stat caps</h2>
          <ul className="space-y-2 text-sm">
            {PER_STAT_CAPS.map((c) => (
              <li key={c.cap} className="rounded-lg border border-border bg-surface p-3">
                <span className="font-medium text-ki">{c.cap}</span>{" "}
                <span className="text-muted">— {c.how}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Level cap — the Whis chain</h2>
          <ul className="space-y-2 text-sm">
            {WHIS_CHAIN.map((w) => (
              <li key={w.cap} className="rounded-lg border border-border bg-surface p-3">
                <span className="font-medium text-aura">{w.food}</span>{" "}
                <span className="text-muted">→ Lv {w.cap}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Body & height */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Body type &amp; height</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-4 text-sm">
            <h3 className="mb-1 font-medium">Body type</h3>
            <p className="text-muted">
              <span className="text-ink">Thick</span> = +3% Basic &amp; Strike ·{" "}
              <span className="text-ink">Thin</span> = +3% Ki Blast · Average = +1.5% split. Strike
              builds go Thick; ki builds go Thin.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4 text-sm">
            <h3 className="mb-1 font-medium">Height</h3>
            <p className="text-muted">
              Taller = more HP, less speed (Height 4 = 110% HP / 95% speed); shorter = less HP, more
              speed (Height 1 = 95% HP / 110% speed).
            </p>
          </div>
        </div>
        <p className="text-xs text-muted">
          A QQ Bang arrow is worth 5 points and applies across 4 gear slots (a +5 ≈ +20 on the
          sheet). A +5 to an attack stat ≈ +6.66% damage.
        </p>
      </section>

      <footer className="border-t border-border pt-4 text-xs text-muted">
        As of {CURRENT_VERSION.era} ({CURRENT_VERSION.releaseDate}). The attribute, cap, and points
        figures are community-compiled (the game does not expose these tables in its data files);
        source:{" "}
        <a
          className="text-ki hover:underline"
          href="https://dbxv2.fandom.com/wiki/Attributes"
          target="_blank"
          rel="noreferrer"
        >
          Attributes (Fandom)
        </a>
        .
      </footer>
    </div>
  );
}
