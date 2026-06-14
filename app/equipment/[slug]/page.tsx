import Link from "next/link";
import { notFound } from "next/navigation";
import { getEquipment, getEquipmentPiece } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { pctTone, StatStrip, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getEquipment().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getEquipmentPiece(slug);
  return { title: e ? e.name : "Equipment" };
}

const STATS: [string, "health" | "ki" | "stamina" | "basic" | "strike" | "blast"][] = [
  ["Health", "health"],
  ["Ki", "ki"],
  ["Stamina", "stamina"],
  ["Basic Attack", "basic"],
  ["Strike Super", "strike"],
  ["Ki Blast Super", "blast"],
];
const sv = (n: number) => (n > 0 ? `+${n}` : `${n}`);

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getEquipmentPiece(slug);
  if (!e) notFound();

  const st = e.stats || {};
  const strip = [
    { label: "Slot", value: e.slot, tone: "muted" },
    ...STATS.filter(([, k]) => typeof st[k] === "number").map(([label, k]) => ({
      label,
      value: sv(st[k] as number),
      tone: pctTone(st[k] as number),
    })),
    ...(e.race ? [{ label: "Race", value: e.race, tone: "aura" }] : []),
  ];

  const hasStats = STATS.some(([, k]) => typeof st[k] === "number");

  return (
    <article className="space-y-6">
      <div>
        <Link href="/equipment" className="text-xs text-muted hover:text-ink">
          ← Equipment
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{e.name}</h1>
          <ConfidenceBadge confidence={e.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/equipment/${e.slug}`} />

      <p className="text-sm text-muted">
        {e.set ? (
          <>
            <span className="text-muted">Set:</span>{" "}
            <Linked text={e.set} selfHref={`/equipment/${e.slug}`} />
            {e.source ? " · " : ""}
          </>
        ) : null}
        {e.source ? (
          <>
            <span className="text-muted">Where to get:</span>{" "}
            <Linked text={e.source} selfHref={`/equipment/${e.slug}`} />
          </>
        ) : null}
      </p>

      {!hasStats && (
        <p className="text-xs text-muted">
          No numeric stat line is tabulated for this item on the wiki (cosmetic, or stats not
          listed). Remember a QQ Bang overrides clothing stats anyway.
        </p>
      )}

      {e.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={e.summary} selfHref={`/equipment/${e.slug}`} />
        </p>
      )}

      {e.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(e.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          last verified <VerifiedBadge lastVerified={e.lastVerified} />
        </span>
        {e.sources.length > 0 && (
          <span>
            Source:{" "}
            {e.sources.map((src, i) => (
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
