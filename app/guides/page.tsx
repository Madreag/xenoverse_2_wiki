import Link from "next/link";
import { getGuides } from "@/lib/content";

export const metadata = { title: "Guides" };

const catStyle: Record<string, string> = {
  pvp: "border-danger/40 bg-danger/10 text-danger",
  pve: "border-good/40 bg-good/10 text-good",
  build: "border-ki/40 bg-ki/10 text-ki",
  "tier-list": "border-aura/40 bg-aura/10 text-aura",
  tech: "border-time/40 bg-time/10 text-time",
  progression: "border-aura/40 bg-aura/10 text-aura",
};

const catOrder: Record<string, number> = {
  progression: 0,
  build: 1,
  "tier-list": 2,
  pve: 3,
  pvp: 4,
  tech: 5,
};

export default function Page() {
  const guides = [...getGuides()].sort(
    (a, b) => (catOrder[a.category] ?? 9) - (catOrder[b.category] ?? 9) || a.title.localeCompare(b.title),
  );
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Guides <span className="text-base font-normal text-muted">({guides.length})</span>
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Meta &amp; strategy: how matches are won, what to build, and the tech that separates
          high-level play.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {guides.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group rounded-xl border border-border bg-surface p-5 hover:border-ki/50"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-semibold group-hover:text-ki">{g.title}</h2>
              <span
                className={`rounded border px-1.5 py-0.5 text-xs ${catStyle[g.category] ?? catStyle.build}`}
              >
                {g.category}
              </span>
            </div>
            {g.summary && <p className="mt-2 text-sm text-muted">{g.summary}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
