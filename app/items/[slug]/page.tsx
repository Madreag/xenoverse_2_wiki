import Link from "next/link";
import { notFound } from "next/navigation";
import { getItem, getItems } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { StatStrip, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getItems().map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const it = getItem(slug);
  return { title: it ? it.name : "Item" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const it = getItem(slug);
  if (!it) notFound();

  const strip = [
    { label: "Category", value: it.category, tone: "aura" },
    { label: "Source", value: it.source ?? "—", tone: "muted" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/items" className="text-xs text-muted hover:text-ink">
          ← Items
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{it.name}</h1>
          <ConfidenceBadge confidence={it.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/items/${it.slug}`} />

      {it.effect && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted">Effect</h2>
          <p className="text-sm"><Linked text={it.effect} selfHref={`/items/${it.slug}`} /></p>
        </div>
      )}

      {it.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(it.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          last verified <VerifiedBadge lastVerified={it.lastVerified} />
        </span>
        {it.sources.length > 0 && (
          <span>
            Sources:{" "}
            {it.sources.map((src, i) => (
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
