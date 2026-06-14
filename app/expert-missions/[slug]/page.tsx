import Link from "next/link";
import { notFound } from "next/navigation";
import { getExpertMission, getExpertMissions } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { StatStrip, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getExpertMissions().map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const x = getExpertMission(slug);
  return { title: x ? `Expert Mission: ${x.name}` : "Expert Mission" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const x = getExpertMission(slug);
  if (!x) notFound();

  const strip = [
    {
      label: "Stars",
      value: typeof x.stars === "number" ? "★".repeat(x.stars) : "—",
      tone: "aura",
    },
    { label: "Rec. level", value: x.level ? `Lv ${x.level}` : "—", tone: "ki" },
    { label: "Time limit", value: x.timeLimitMin ? `${x.timeLimitMin} min` : "—" },
    { label: "Zeni", value: x.zeni ? `${x.zeni.toLocaleString()}` : "—", tone: "good" },
    {
      label: "Zeni (Ultimate Finish)",
      value: x.ultZeni && x.ultZeni !== x.zeni ? x.ultZeni.toLocaleString() : "—",
      tone: "good",
    },
    { label: "TP (first clear)", value: x.tpOnce ? `${x.tpOnce}` : "—", tone: "aura" },
    { label: "Players", value: x.players ?? "—" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/expert-missions" className="text-xs text-muted hover:text-ink">
          ← Expert Missions
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{x.name}</h1>
          <ConfidenceBadge confidence={x.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/expert-missions/${x.slug}`} />

      {x.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={x.summary} selfHref={`/expert-missions/${x.slug}`} />
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {x.enemies.length > 0 && (
          <div className="rounded-xl border border-border bg-surface p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Enemies
            </h2>
            <ul className="space-y-1 text-sm">
              {x.enemies.map((e, i) => (
                <li key={i}>• <Linked text={e} selfHref={`/expert-missions/${x.slug}`} /></li>
              ))}
            </ul>
          </div>
        )}
        {x.rewards.length > 0 && (
          <div className="rounded-xl border border-border bg-surface p-4">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
              Rewards
            </h2>
            <ul className="space-y-1 text-sm">
              {x.rewards.map((r, i) => (
                <li key={i}>• <Linked text={r} selfHref={`/expert-missions/${x.slug}`} /></li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {x.unlock && (
        <div className="rounded-xl border border-aura/30 bg-aura/5 p-4">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-aura">
            How to unlock
          </h2>
          <p className="text-sm"><Linked text={x.unlock} selfHref={`/expert-missions/${x.slug}`} /></p>
        </div>
      )}

      {x.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(x.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          last verified <VerifiedBadge lastVerified={x.lastVerified} />
        </span>
        {x.sources.length > 0 && (
          <span>
            Sources:{" "}
            {x.sources.map((src, i) => (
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
