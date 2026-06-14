import Link from "next/link";
import { notFound } from "next/navigation";
import { getSkill, getSkills } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { StatStrip, TierBadge, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getSkills().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSkill(slug);
  return { title: s ? s.name : "Skill" };
}

const classLabel: Record<string, string> = {
  super: "Super",
  ultimate: "Ultimate",
  evasive: "Evasive",
};

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getSkill(slug);
  if (!s) notFound();

  const costKnown = s.kiCost != null || s.staminaCost != null;
  const cost =
    s.kiCost != null ? `${s.kiCost} Ki` : s.staminaCost != null ? `${s.staminaCost} Stamina` : "—";

  const strip = [
    { label: "Class", value: classLabel[s.class] ?? s.class, tone: "muted" },
    { label: "Element", value: s.element === "none" ? "—" : s.element, tone: "ki" },
    { label: "Damage", value: s.damage ?? "—", tone: "good" },
    { label: "Hits", value: s.hits ?? "—", tone: "muted" },
    { label: "Cost", value: costKnown ? cost : "—", tone: "ki" },
    { label: "Tier", value: s.tier ?? "—", tone: "aura" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/skills" className="text-xs text-muted hover:text-ink">
          ← Skills
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{s.name}</h1>
          <TierBadge tier={s.tier} />
          <ConfidenceBadge confidence={s.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/skills/${s.slug}`} />

      {s.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={s.summary} selfHref={`/skills/${s.slug}`} />
        </p>
      )}

      {(s.mentor || s.dlc || s.source) && (
        <p className="text-sm text-muted">
          {s.mentor ? (
            <>
              Mentor: <Linked text={s.mentor} selfHref={`/skills/${s.slug}`} />
            </>
          ) : null}
          {s.mentor && (s.dlc || s.source) ? " · " : ""}
          {s.dlc ? <Linked text={s.dlc} selfHref={`/skills/${s.slug}`} /> : null}
          {s.dlc && s.source ? " · " : ""}
          {s.source ? (
            <>
              Source: <Linked text={s.source} selfHref={`/skills/${s.slug}`} />
            </>
          ) : null}
        </p>
      )}

      {!costKnown && (
        <p className="text-xs text-muted">Ki cost is not listed on the source wiki page.</p>
      )}

      {s.mechanics && (
        <div className="rounded-xl border border-border bg-surface p-4">
          <h2 className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted">
            Mechanics
          </h2>
          <p className="text-sm">
            <Linked text={s.mechanics} selfHref={`/skills/${s.slug}`} />
          </p>
        </div>
      )}

      {s.properties.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {s.properties.map((p, i) => (
            <span
              key={i}
              className="rounded-full border border-ki/30 bg-ki/10 px-2.5 py-0.5 text-xs text-ki"
            >
              {p}
            </span>
          ))}
        </div>
      )}

      {s.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(s.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          As of {s.asOfVersion ?? "?"} · last verified <VerifiedBadge lastVerified={s.lastVerified} />
        </span>
        {s.sources.length > 0 && (
          <span>
            Sources:{" "}
            {s.sources.map((src, i) => (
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
