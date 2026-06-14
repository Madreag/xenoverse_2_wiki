import Link from "next/link";
import { notFound } from "next/navigation";
import { getStoryChapter, getStoryChapters } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getStoryChapters().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getStoryChapter(slug);
  return { title: c ? c.name : "Story chapter" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getStoryChapter(slug);
  if (!c) notFound();

  return (
    <article className="space-y-6">
      <div>
        <Link href="/story" className="text-xs text-muted hover:text-ink">
          ← Story
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{c.name}</h1>
          <ConfidenceBadge confidence={c.confidence} />
        </div>
        {c.arc && <p className="mt-1 text-sm text-aura">{c.arc}</p>}
      </div>

      {c.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={c.summary} selfHref={`/story/${c.slug}`} />
        </p>
      )}

      {c.quests.length > 0 && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
            Quests in this chapter
          </h2>
          <ol className="list-decimal space-y-1 pl-5 text-sm">
            {c.quests.map((q, i) => (
              <li key={i}><Linked text={q} selfHref={`/story/${c.slug}`} /></li>
            ))}
          </ol>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {c.rewards.length > 0 && (
          <div className="rounded-xl border border-border bg-surface p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Rewards
            </h2>
            <ul className="space-y-1 text-sm">
              {c.rewards.map((r, i) => (
                <li key={i}>• <Linked text={r} /></li>
              ))}
            </ul>
          </div>
        )}
        {c.unlocks.length > 0 && (
          <div className="rounded-xl border border-aura/30 bg-aura/5 p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-aura">
              Completing this unlocks
            </h2>
            <ul className="space-y-1 text-sm">
              {c.unlocks.map((u, i) => (
                <li key={i}>• <Linked text={u} /></li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {c.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(c.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          last verified <VerifiedBadge lastVerified={c.lastVerified} />
        </span>
        {c.sources.length > 0 && (
          <span>
            Sources:{" "}
            {c.sources.map((src, i) => (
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
