import Link from "next/link";
import { notFound } from "next/navigation";
import { getTimeRift, getTimeRifts } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getTimeRifts().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getTimeRift(slug);
  return { title: r ? r.name : "Time Rift" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getTimeRift(slug);
  if (!r) notFound();

  return (
    <article className="space-y-6">
      <div>
        <Link href="/time-rifts" className="text-xs text-muted hover:text-ink">
          ← Time Rifts
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{r.name}</h1>
          <ConfidenceBadge confidence={r.confidence} />
        </div>
        {r.location && <p className="mt-1 text-sm text-muted">{r.location}</p>}
      </div>

      {r.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={r.summary} selfHref={`/time-rifts/${r.slug}`} />
        </p>
      )}

      {r.system && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted">
            How it works
          </h2>
          <p className="text-sm">{r.system}</p>
        </div>
      )}

      {r.quests.length > 0 && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
            Quest line
          </h2>
          <ul className="space-y-1 text-sm">
            {r.quests.map((q, i) => (
              <li key={i}>• <Linked text={q} selfHref={`/time-rifts/${r.slug}`} /></li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {r.rewards.length > 0 && (
          <div className="rounded-xl border border-border bg-surface p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Notable rewards
            </h2>
            <ul className="space-y-1 text-sm">
              {r.rewards.map((x, i) => (
                <li key={i}>• <Linked text={x} /></li>
              ))}
            </ul>
          </div>
        )}
        {r.unlocks.length > 0 && (
          <div className="rounded-xl border border-aura/30 bg-aura/5 p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-aura">
              Unlocks
            </h2>
            <ul className="space-y-1 text-sm">
              {r.unlocks.map((u, i) => (
                <li key={i}>• <Linked text={u} /></li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {r.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(r.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          last verified <VerifiedBadge lastVerified={r.lastVerified} />
        </span>
        {r.sources.length > 0 && (
          <span>
            Sources:{" "}
            {r.sources.map((src, i) => (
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
