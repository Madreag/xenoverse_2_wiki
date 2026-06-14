import Link from "next/link";
import { getRaces } from "@/lib/content";
import { VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Races" };

export default function Page() {
  const races = getRaces();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Races <span className="text-base font-normal text-muted">({races.length})</span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          The five Create-a-Character races. Each has distinct passives, stat tendencies, and
          transformation access.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {races.map((r) => (
          <Link
            key={r.slug}
            href={`/races/${r.slug}`}
            className="group rounded-xl border border-border bg-surface p-5 hover:border-ki/50"
          >
            <div className="flex items-baseline justify-between">
              <h2 className="font-semibold group-hover:text-ki">{r.name}</h2>
              <span className="text-xs text-muted">{r.genders.join(" / ") || "—"}</span>
            </div>
            {r.passive && <p className="mt-2 text-sm text-muted">{r.passive}</p>}
            <div className="mt-3 text-xs">
              <VerifiedBadge lastVerified={r.lastVerified} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
