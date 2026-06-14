import Link from "next/link";
import { notFound } from "next/navigation";
import { getTransformation, getTransformations } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { fmtPct, pctTone, StatStrip, TierBadge, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getTransformations().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTransformation(slug);
  return { title: t ? t.name : "Transformation" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTransformation(slug);
  if (!t) notFound();

  const strip = [
    { label: "Ki Cost", value: t.kiCost ?? "—", tone: "ki" },
    { label: "Strike", value: fmtPct(t.strikeAtk), tone: pctTone(t.strikeAtk) },
    { label: "Ki Blast", value: fmtPct(t.blastAtk), tone: pctTone(t.blastAtk) },
    { label: "Strike Def", value: fmtPct(t.strikeDef), tone: pctTone(t.strikeDef) },
    { label: "Blast Def", value: fmtPct(t.blastDef), tone: pctTone(t.blastDef) },
    ...(typeof t.basicAtk === "number"
      ? [{ label: "Basic Atk", value: fmtPct(t.basicAtk), tone: pctTone(t.basicAtk) }]
      : []),
    ...(typeof t.speed === "number"
      ? [{ label: "Speed", value: fmtPct(t.speed), tone: pctTone(t.speed) }]
      : []),
    ...(typeof t.drainPerSec === "number"
      ? [{ label: "Drain", value: `${t.drainPerSec}/s`, tone: "bad" }]
      : []),
    { label: "Tier", value: t.tier ?? "—", tone: "aura" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/transformations" className="text-xs text-muted hover:text-ink">
          ← Transformations
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{t.name}</h1>
          <TierBadge tier={t.tier} />
          <ConfidenceBadge confidence={t.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/transformations/${t.slug}`} />

      {t.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={t.summary} selfHref={`/transformations/${t.slug}`} />
        </p>
      )}

      <p className="text-sm text-muted">
        <span className="text-muted">Resource:</span>{" "}
        {t.resourceModel}
        {typeof t.drainPerSec === "number" ? ` (${t.drainPerSec}/s)` : ""}
        {" · "}
        <span className="text-muted">Races:</span> {t.races.length ? t.races.join(", ") : "—"}
      </p>

      {t.stages.length > 0 && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">Stages</h2>
          <ul className="space-y-1 text-sm text-muted">
            {t.stages.map((s, i) => (
              <li key={i}><Linked text={s} /></li>
            ))}
          </ul>
        </div>
      )}

      {t.unlock && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted">
            How to unlock
          </h2>
          <p className="text-sm"><Linked text={t.unlock} selfHref={`/transformations/${t.slug}`} /></p>
        </div>
      )}

      {t.drawbacks && (
        <div className="rounded-xl border border-danger/30 bg-danger/5 p-4">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-danger">
            Drawbacks
          </h2>
          <p className="text-sm"><Linked text={t.drawbacks} selfHref={`/transformations/${t.slug}`} /></p>
        </div>
      )}

      {t.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(t.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          As of {t.asOfVersion ?? "?"} · last verified <VerifiedBadge lastVerified={t.lastVerified} />
        </span>
        {t.sources.length > 0 && (
          <span>
            Sources:{" "}
            {t.sources.map((s, i) => (
              <span key={i}>
                {i > 0 ? ", " : ""}
                {s.startsWith("http") ? (
                  <a className="text-ki hover:underline" href={s} target="_blank" rel="noreferrer">
                    [{i + 1}]
                  </a>
                ) : (
                  s
                )}
              </span>
            ))}
          </span>
        )}
      </div>
    </article>
  );
}
