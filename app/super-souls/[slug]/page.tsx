import Link from "next/link";
import { notFound } from "next/navigation";
import { getSuperSoul, getSuperSouls } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { StatStrip, TierBadge, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getSuperSouls().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSuperSoul(slug);
  return { title: s ? s.name : "Super Soul" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSuperSoul(slug);
  if (!s) notFound();

  const strip = [
    {
      label: "Magnitude",
      value: s.magnitude && s.magnitude !== "-" ? s.magnitude : "—",
      tone: "good",
    },
    { label: "Tier", value: s.tier ?? "—", tone: "aura" },
    { label: "Source", value: s.source ?? "—", tone: "muted" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/super-souls" className="text-xs text-muted hover:text-ink">
          ← Super Souls
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{s.name}</h1>
          <TierBadge tier={s.tier} />
          <ConfidenceBadge confidence={s.confidence} />
        </div>
        {s.character && (
          <p className="mt-1 text-sm text-muted">
            Themed on <Linked text={s.character} />
          </p>
        )}
      </div>

      <StatStrip items={strip} selfHref={`/super-souls/${s.slug}`} />

      <div className="rounded-xl border border-border bg-surface p-4">
        <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted">Effect</h2>
        <p className="text-sm">
          <Linked text={s.effect} selfHref={`/super-souls/${s.slug}`} />
        </p>
        <dl className="mt-3 space-y-2 text-sm">
          {s.trigger && (
            <div>
              <dt className="text-muted">Trigger</dt>
              <dd><Linked text={s.trigger} /></dd>
            </div>
          )}
          {s.sideEffects && (
            <div>
              <dt className="text-muted">Side effects</dt>
              <dd><Linked text={s.sideEffects} /></dd>
            </div>
          )}
        </dl>
      </div>

      {s.buildUse && (
        <div className="rounded-xl border border-aura/30 bg-aura/5 p-4">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-aura">
            Build use
          </h2>
          <p className="text-sm">
            <Linked text={s.buildUse} selfHref={`/super-souls/${s.slug}`} />
          </p>
        </div>
      )}

      {s.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(s.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          As of {s.asOfVersion ?? "?"} · last verified <VerifiedBadge lastVerified={s.lastVerified} />
        </span>
        {s.sources.length > 0 && (
          <span>
            Sources:{" "}
            {s.sources.map((src, i) => (
              <span key={i}>
                {i > 0 ? ", " : ""}
                {src.startsWith("http") ? (
                  <a className="text-ki hover:underline" href={src} target="_blank" rel="noreferrer">
                    [{i + 1}]
                  </a>
                ) : (
                  src
                )}
              </span>
            ))}
          </span>
        )}
      </div>
    </article>
  );
}
