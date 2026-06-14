import Link from "next/link";
import { notFound } from "next/navigation";
import { getDLC, getDLCs } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { StatStrip, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getDLCs().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDLC(slug);
  return { title: d ? d.name : "DLC" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDLC(slug);
  if (!d) notFound();

  const strip = [
    { label: "Released", value: d.releaseDate, tone: "ki" },
    { label: "Type", value: d.type, tone: d.type === "free" ? "good" : "aura" },
    { label: "Characters", value: d.characters.length || "—", tone: "muted" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/dlc" className="text-xs text-muted hover:text-ink">
          ← DLC &amp; Updates
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{d.name}</h1>
          {d.upcoming && (
            <span className="rounded border border-aura/40 bg-aura/10 px-1.5 py-0.5 text-xs text-aura">
              upcoming
            </span>
          )}
          <ConfidenceBadge confidence={d.confidence} />
        </div>
        {d.era && <p className="mt-1 text-sm text-muted">{d.era}</p>}
      </div>

      <StatStrip items={strip} selfHref={`/dlc/${d.slug}`} />

      {d.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={d.summary} selfHref={`/dlc/${d.slug}`} />
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {d.characters.length > 0 && (
          <div className="rounded-xl border border-border bg-surface p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Playable characters
            </h2>
            <ul className="space-y-1 text-sm">
              {d.characters.map((c, i) => (
                <li key={i}>• <Linked text={c} /></li>
              ))}
            </ul>
          </div>
        )}
        {d.adds.length > 0 && (
          <div className="rounded-xl border border-border bg-surface p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Also adds
            </h2>
            <ul className="space-y-1 text-sm">
              {d.adds.map((c, i) => (
                <li key={i}>• <Linked text={c} /></li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {d.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(d.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          As of {d.asOfVersion ?? "?"} · last verified <VerifiedBadge lastVerified={d.lastVerified} />
        </span>
        {d.sources.length > 0 && (
          <span>
            Sources:{" "}
            {d.sources.map((src, i) => (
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
