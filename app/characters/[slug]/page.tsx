import Link from "next/link";
import { notFound } from "next/navigation";
import { getCharacter, getCharacters } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { StatStrip, ConfidenceBadge, VerifiedBadge, Linked } from "@/components/ui";

export function generateStaticParams() {
  return getCharacters().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCharacter(slug);
  return { title: c ? c.name : "Character" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCharacter(slug);
  if (!c) notFound();

  const strip = [
    { label: "Playable forms", value: c.variations.length, tone: "ki" },
    { label: "In base game", value: c.inBaseGame ? "Yes" : "DLC only", tone: c.inBaseGame ? "good" : "aura" },
    { label: "Origin", value: c.origins.join(", "), tone: "muted" },
  ];

  return (
    <article className="space-y-6">
      <div>
        <Link href="/characters" className="text-xs text-muted hover:text-ink">
          ← Roster
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-bold">{c.name}</h1>
          <ConfidenceBadge confidence={c.confidence} />
        </div>
      </div>

      <StatStrip items={strip} selfHref={`/characters/${c.slug}`} />

      {c.summary && (
        <p className="max-w-2xl text-muted">
          <Linked text={c.summary} selfHref={`/characters/${c.slug}`} />
        </p>
      )}

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">Playable form / roster slot</th>
              <th className="px-3 py-2">Origin</th>
              <th className="px-3 py-2">Source</th>
            </tr>
          </thead>
          <tbody>
            {c.variations.map((v, i) => (
              <tr key={i} className="border-t border-border">
                <td className="px-3 py-2 font-medium">{v.rosterName}</td>
                <td className="px-3 py-2 text-muted">{v.origin}</td>
                <td className="px-3 py-2">
                  {v.source === "Base" || v.source === "Preorder Bonus" ? (
                    <span className="text-good">
                      <Linked text={v.source} />
                    </span>
                  ) : (
                    <span className="text-aura">
                      <Linked text={v.source} />
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {c.body && (
        <div
          className="prose max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(c.body) }}
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-muted">
        <span className="flex items-center gap-1">
          As of {c.asOfVersion ?? "?"} · last verified <VerifiedBadge lastVerified={c.lastVerified} />
        </span>
        {c.sources.length > 0 && (
          <span>
            Source:{" "}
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
