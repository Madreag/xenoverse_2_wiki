import Link from "next/link";
import { notFound } from "next/navigation";
import { getPatchNote, getPatchNotes } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { StatStrip, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getPatchNotes().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPatchNote(slug);
  return { title: p ? `${p.version}` : "Patch" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPatchNote(slug);
  if (!p) notFound();

  const strip = [
    { label: "Released", value: p.releaseDate, tone: "ki" },
    { label: "Type", value: p.type, tone: "aura" },
    {
      label: "Level cap",
      value: typeof p.levelCap === "number" ? `→ ${p.levelCap}` : "—",
      tone: "good",
    },
    { label: "Changes", value: p.changes.length || "—", tone: "muted" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/patches" className="text-xs text-muted hover:text-ink">
          ← Patch Notes
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{p.version}</h1>
          <ConfidenceBadge confidence={p.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/patches/${p.slug}`} />

      {p.headline && (
        <p className="max-w-2xl">
          <Linked text={p.headline} selfHref={`/patches/${p.slug}`} />
        </p>
      )}
      {p.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={p.summary} selfHref={`/patches/${p.slug}`} />
        </p>
      )}

      {p.changes.length > 0 && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">Changes</h2>
          <ul className="space-y-1 text-sm">
            {p.changes.map((c, i) => (
              <li key={i}>• <Linked text={c} /></li>
            ))}
          </ul>
        </div>
      )}

      {p.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(p.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          last verified <VerifiedBadge lastVerified={p.lastVerified} />
        </span>
        {p.sources.length > 0 && (
          <span>
            Sources:{" "}
            {p.sources.map((src, i) => (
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
