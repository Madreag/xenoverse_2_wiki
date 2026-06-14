import Link from "next/link";
import { getParallelQuests } from "@/lib/content";
import { VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Parallel Quests" };

export default function Page() {
  const pqs = getParallelQuests();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Parallel Quests (PQs)</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          All <strong className="text-ink">183</strong> Parallel Quests (PQ 1–184; there is no PQ
          36) — the game&apos;s core farming loop. Every page lists exact Zeni/XP payouts, full
          drop tables with datamined percentages, Ultimate Finish conditions, and the unlock
          chain.
        </p>
      </header>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Stars</th>
              <th className="px-3 py-2">Notable reward</th>
              <th className="px-3 py-2">Verified</th>
            </tr>
          </thead>
          <tbody>
            {pqs.map((q) => (
              <tr key={q.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2 tabular-nums text-muted">{q.number}</td>
                <td className="px-3 py-2">
                  <Link
                    href={`/parallel-quests/${q.slug}`}
                    className="font-medium text-ki hover:underline"
                  >
                    {q.name}
                  </Link>
                </td>
                <td className="px-3 py-2 text-aura">
                  {typeof q.stars === "number" ? "★".repeat(q.stars) : "—"}
                </td>
                <td className="px-3 py-2 text-muted">{q.rewards[0] ?? "—"}</td>
                <td className="px-3 py-2">
                  <VerifiedBadge lastVerified={q.lastVerified} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
