import Link from "next/link";
import { notFound } from "next/navigation";
import { getChallenge, getChallenges } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getChallenges().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getChallenge(slug);
  return { title: c ? `Challenge: ${c.name}` : "Challenge" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getChallenge(slug);
  if (!c) notFound();

  return (
    <article className="space-y-6">
      <div>
        <Link href="/challenges" className="text-xs text-muted hover:text-ink">
          ← Training Challenges
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{c.name}</h1>
          <ConfidenceBadge confidence={c.confidence} />
        </div>
        {typeof c.stars === "number" && c.stars > 0 && (
          <p className="mt-1 text-sm text-aura">{"★".repeat(c.stars)}</p>
        )}
      </div>

      {c.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={c.summary} selfHref={`/challenges/${c.slug}`} />
        </p>
      )}

      {c.objective && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted">
            Objective
          </h2>
          <p className="text-sm whitespace-pre-line">{c.objective}</p>
        </div>
      )}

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
