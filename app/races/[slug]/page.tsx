import Link from "next/link";
import { notFound } from "next/navigation";
import { getRace, getRaces, getTransformation } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getRaces().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getRace(slug);
  return { title: r ? r.name : "Race" };
}

function PointList({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">{title}</h2>
      <ul className="space-y-1 text-sm">
        {items.map((x, i) => (
          <li key={i}>• <Linked text={x} /></li>
        ))}
      </ul>
    </div>
  );
}

const statRows: { label: string; key: string }[] = [
  { label: "Base HP (Lv 80)", key: "baseHP" },
  { label: "Basic Attack", key: "basicAttack" },
  { label: "Basic Ki Blast", key: "basicKiBlast" },
  { label: "Strike Super", key: "strikeSuper" },
  { label: "Ki Super", key: "kiSuper" },
  { label: "Ground Speed", key: "groundSpeed" },
  { label: "Air Speed", key: "airSpeed" },
];

function fmtStat(key: string, v: number | undefined): string {
  if (v == null) return "—";
  if (key === "baseHP") return v.toLocaleString("en-US");
  return String(v);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getRace(slug);
  if (!r) notFound();

  const forms = r.transformations.map((s) => ({ slug: s, form: getTransformation(s) }));

  return (
    <article className="space-y-6">
      <div>
        <Link href="/races" className="text-xs text-muted hover:text-ink">
          ← Races
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{r.name}</h1>
          <span className="text-sm text-muted">{r.genders.join(" / ")}</span>
          <ConfidenceBadge confidence={r.confidence} />
        </div>
      </div>

      {/* Numbers first: base stats table */}
      {r.genderStats.length > 0 && (
        <section>
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
            Base stats &amp; modifiers
          </h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-3 py-2">Stat</th>
                  {r.genderStats.map((g) => (
                    <th key={g.gender} className="px-3 py-2 text-right">
                      {g.gender}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {statRows.map((row) => (
                  <tr key={row.key} className="border-t border-border">
                    <td className="px-3 py-2 text-muted">{row.label}</td>
                    {r.genderStats.map((g) => {
                      const v = (g as unknown as Record<string, number | undefined>)[row.key];
                      return (
                        <td key={g.gender} className="px-3 py-2 text-right tabular-nums">
                          {fmtStat(row.key, v)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted">
            Damage modifiers use a ~7.0–8.0 base scale (higher = better; they don&apos;t scale with
            level, and the real-damage spread top-to-bottom is only ~1–2%). HP at Lv 80, tallest
            height, 0 attributes (10,000 HP = 1 bar). Source: Archmage MC&apos;s datamined Numbers
            Guide.
          </p>
        </section>
      )}

      {r.passiveDetails.length > 0 && (
        <section className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
            Passive values (exact)
          </h2>
          <dl className="space-y-2 text-sm">
            {r.passiveDetails.map((p, i) => (
              <div key={i} className="border-t border-border pt-2 first:border-0 first:pt-0">
                <dt className="font-medium text-ink"><Linked text={p.effect} /></dt>
                <dd className="text-muted"><Linked text={p.value} /></dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {r.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={r.summary} selfHref={`/races/${r.slug}`} />
        </p>
      )}
      {r.passive && (
        <p className="max-w-2xl">
          <span className="text-aura">Passive: </span>
          <span className="text-muted"><Linked text={r.passive} selfHref={`/races/${r.slug}`} /></span>
        </p>
      )}
      {r.traits.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {r.traits.map((t, i) => (
            <span
              key={i}
              className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 text-xs text-muted"
            >
              <Linked text={t} />
            </span>
          ))}
        </div>
      )}

      {r.statTendencies && (
        <div className="rounded-xl border border-border bg-surface p-4 text-sm">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted">
            Stat tendencies
          </h2>
          <p className="text-muted"><Linked text={r.statTendencies} selfHref={`/races/${r.slug}`} /></p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <PointList title="Strengths" items={r.strengths} />
        <PointList title="Weaknesses" items={r.weaknesses} />
      </div>

      {forms.length > 0 && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
            Transformations
          </h2>
          <div className="flex flex-wrap gap-2">
            {forms.map(({ slug, form }) => (
              <Link
                key={slug}
                href={`/transformations/${slug}`}
                className={`rounded border px-2 py-1 text-sm ${
                  form ? "border-ki/40 text-ki hover:bg-ki/10" : "border-border text-muted"
                }`}
              >
                {form ? form.name : slug}
              </Link>
            ))}
          </div>
        </div>
      )}

      {r.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(r.body) }}
        />
      )}

      <div className="flex items-center gap-1 border-t border-border pt-4 text-xs text-muted">
        As of {r.asOfVersion ?? "?"} · last verified <VerifiedBadge lastVerified={r.lastVerified} />
      </div>
    </article>
  );
}
