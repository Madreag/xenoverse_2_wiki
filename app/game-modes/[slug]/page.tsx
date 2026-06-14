import Link from "next/link";
import { notFound } from "next/navigation";
import { getGameMode, getGameModes } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { StatStrip, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getGameModes().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getGameMode(slug);
  return { title: m ? m.name : "Game Mode" };
}

const catLabel: Record<string, string> = {
  story: "Story",
  farming: "Farming",
  "co-op": "Co-op",
  minigame: "Mini-game",
  pvp: "PvP",
  hub: "Hub",
};

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getGameMode(slug);
  if (!m) notFound();

  const strip = [
    { label: "Players", value: m.players ?? "—", tone: "ki" },
    { label: "Type", value: catLabel[m.category] ?? m.category, tone: "aura" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/game-modes" className="text-xs text-muted hover:text-ink">
          ← Game Modes
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{m.name}</h1>
          <ConfidenceBadge confidence={m.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/game-modes/${m.slug}`} />

      {m.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={m.summary} selfHref={`/game-modes/${m.slug}`} />
        </p>
      )}

      {(m.access || m.rewards.length > 0) && (
        <div className="rounded-xl border border-border bg-surface p-4">
          {m.access && (
            <p className="text-sm">
              <span className="text-muted">How to access: </span>
              <Linked text={m.access} selfHref={`/game-modes/${m.slug}`} />
            </p>
          )}
          {m.rewards.length > 0 && (
            <div className="mt-2">
              <p className="text-sm text-muted">Rewards</p>
              <ul className="mt-1 space-y-1 text-sm">
                {m.rewards.map((r, i) => (
                  <li key={i}>• <Linked text={r} /></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {m.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(m.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          last verified <VerifiedBadge lastVerified={m.lastVerified} />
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
