import Link from "next/link";
import { notFound } from "next/navigation";
import { getQQBang, getQQBangs } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { pctTone, StatStrip, TierBadge, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getQQBangs().map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = getQQBang(slug);
  return { title: q ? q.name : "QQ Bang" };
}

const sv = (n: number) => (n > 0 ? `+${n}` : `${n}`);

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = getQQBang(slug);
  if (!q) notFound();

  const st = q.stats;
  const strip = [
    { label: "Health", value: sv(st.health), tone: pctTone(st.health) },
    { label: "Ki", value: sv(st.ki), tone: pctTone(st.ki) },
    { label: "Stamina", value: sv(st.stamina), tone: pctTone(st.stamina) },
    { label: "Basic", value: sv(st.basic), tone: pctTone(st.basic) },
    { label: "Strike", value: sv(st.strike), tone: pctTone(st.strike) },
    { label: "Ki Blast", value: sv(st.blast), tone: pctTone(st.blast) },
    { label: "Stars", value: typeof q.stars === "number" ? "★".repeat(q.stars) : "—", tone: "aura" },
    { label: "Tier", value: q.tier ?? "—", tone: "aura" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/qq-bangs" className="text-xs text-muted hover:text-ink">
          ← QQ Bangs
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{q.name}</h1>
          <TierBadge tier={q.tier} />
          <ConfidenceBadge confidence={q.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/qq-bangs/${q.slug}`} />
      <p className="text-xs text-muted">
        Each arrow is worth 5 attribute points and applies across all 4 gear slots (a +5 ≈ +20 on
        the sheet). A +5 to an attack stat ≈ +6.66% damage; a +5 to Ki/Stamina ≈ +2 bars.
      </p>

      {q.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={q.summary} selfHref={`/qq-bangs/${q.slug}`} />
        </p>
      )}

      {q.recipe.length > 0 && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">
            Sample recipe (RNG)
          </h2>
          <ul className="space-y-1 text-sm">
            {q.recipe.map((r, i) => (
              <li key={i}>• <Linked text={r} /></li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">
            QQ Bang results are randomized — a recipe biases the roll but does not guarantee this
            exact spread.
          </p>
        </div>
      )}

      {q.buildUse && (
        <div className="rounded-xl border border-aura/30 bg-aura/5 p-4">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-aura">Build use</h2>
          <p className="text-sm"><Linked text={q.buildUse} selfHref={`/qq-bangs/${q.slug}`} /></p>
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
          As of {q.asOfVersion ?? "?"} · last verified <VerifiedBadge lastVerified={q.lastVerified} />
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
