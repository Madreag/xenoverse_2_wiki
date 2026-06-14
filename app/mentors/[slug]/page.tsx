import Link from "next/link";
import { notFound } from "next/navigation";
import { getMentor, getMentors } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { StatStrip, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getMentors().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getMentor(slug);
  return { title: m ? `${m.name} (Mentor)` : "Mentor" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getMentor(slug);
  if (!m) notFound();

  const strip = [
    { label: "Skills taught", value: m.skillsTaught.length, tone: "ki" },
    {
      label: "Availability",
      value: m.startingMentor ? "Starter" : (m.dlc ?? "Base game"),
      tone: m.startingMentor ? "good" : "muted",
    },
    { label: "Max-friendship reward", value: m.dualUltimate ?? "—", tone: "aura" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/mentors" className="text-xs text-muted hover:text-ink">
          ← Mentors
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{m.name}</h1>
          <ConfidenceBadge confidence={m.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/mentors/${m.slug}`} />

      {m.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={m.summary} selfHref={`/mentors/${m.slug}`} />
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
            Skills taught
          </h2>
          {m.skillsTaught.length > 0 ? (
            <ul className="space-y-1 text-sm">
              {m.skillsTaught.map((sk, i) => (
                <li key={i}>
                  • <Linked text={sk} selfHref={`/mentors/${m.slug}`} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">—</p>
          )}
        </div>
        <div className="rounded-xl border border-aura/30 bg-aura/5 p-4">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-aura">
            Max-friendship reward
          </h2>
          <p className="text-sm">
            <span className="text-muted">DUAL Ultimate: </span>
            <Linked text={m.dualUltimate ?? "—"} selfHref={`/mentors/${m.slug}`} />
          </p>
          {m.teaches && (
            <p className="mt-2 text-sm text-muted">
              <Linked text={m.teaches} selfHref={`/mentors/${m.slug}`} />
            </p>
          )}
        </div>
      </div>

      {m.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(m.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          As of {m.asOfVersion ?? "?"} · last verified <VerifiedBadge lastVerified={m.lastVerified} />
        </span>
        {m.sources.length > 0 && (
          <span>
            Sources:{" "}
            {m.sources.map((src, i) => (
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
