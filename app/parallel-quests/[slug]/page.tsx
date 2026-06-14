import Link from "next/link";
import { notFound } from "next/navigation";
import { getParallelQuest, getParallelQuests } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { StatStrip, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getParallelQuests().map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = getParallelQuest(slug);
  return { title: q ? `PQ ${q.number}: ${q.name}` : "Parallel Quest" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = getParallelQuest(slug);
  if (!q) notFound();

  const strip = [
    { label: "Quest", value: `PQ ${q.number}`, tone: "ki" },
    {
      label: "Stars",
      value: typeof q.stars === "number" ? "★".repeat(q.stars) : "—",
      tone: "aura",
    },
    { label: "Has Ultimate Finish", value: q.ultimateFinish ? "Yes" : "—", tone: "good" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/parallel-quests" className="text-xs text-muted hover:text-ink">
          ← Parallel Quests
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">
            <span className="text-muted">PQ {q.number}</span> · {q.name}
          </h1>
          <ConfidenceBadge confidence={q.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/parallel-quests/${q.slug}`} />

      {q.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={q.summary} selfHref={`/parallel-quests/${q.slug}`} />
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {q.enemies.length > 0 && (
          <div className="rounded-xl border border-border bg-surface p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Enemies
            </h2>
            <ul className="space-y-1 text-sm">
              {q.enemies.map((e, i) => (
                <li key={i}>
                  • <Linked text={e} />
                </li>
              ))}
            </ul>
          </div>
        )}
        {q.rewards.length > 0 && (
          <div className="rounded-xl border border-border bg-surface p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Notable rewards
            </h2>
            <ul className="space-y-1 text-sm">
              {q.rewards.map((r, i) => (
                <li key={i}>
                  • <Linked text={r} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {q.ultimateFinish && (
        <div className="rounded-xl border border-aura/30 bg-aura/5 p-4">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-aura">
            Ultimate Finish
          </h2>
          <p className="text-sm">
            <Linked text={q.ultimateFinish} />
          </p>
        </div>
      )}

      {q.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(q.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          last verified <VerifiedBadge lastVerified={q.lastVerified} />
        </span>
        {q.sources.length > 0 && (
          <span>
            Sources:{" "}
            {q.sources.map((src, i) => (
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
