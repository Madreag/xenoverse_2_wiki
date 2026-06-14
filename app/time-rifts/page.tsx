import Link from "next/link";
import { getTimeRifts } from "@/lib/content";
import { VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Time Rifts" };

export default function Page() {
  const rifts = getTimeRifts();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Time Rifts</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          The five anomalous time rifts floating around Conton City. Each one is a mini-hub with
          its own quest line, ranking system, and exclusive rewards — including Dragon Balls,
          transformations, and gear you can&apos;t get anywhere else.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {rifts.map((r) => (
          <Link
            key={r.slug}
            href={`/time-rifts/${r.slug}`}
            className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-ki/50"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-ki">{r.name}</h2>
              <VerifiedBadge lastVerified={r.lastVerified} />
            </div>
            {r.summary && <p className="mt-2 text-sm text-muted">{r.summary}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
