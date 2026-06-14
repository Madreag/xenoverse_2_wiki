import Link from "next/link";
import { getExpertMissions } from "@/lib/content";
import { VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Expert Missions" };

export default function Page() {
  const xms = getExpertMissions();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Expert Missions</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Six-player co-op boss hunts against giant and corrupted enemies. Break the boss&apos;s
          armor, dodge Ultimate attacks with the whole team, and finish with a clash. Unlocked
          during the main story (Frieza Saga) at the Expert Mission counter in Conton City.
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
            {xms.map((x) => (
              <tr key={x.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2 tabular-nums text-muted">{x.order}</td>
                <td className="px-3 py-2">
                  <Link
                    href={`/expert-missions/${x.slug}`}
                    className="font-medium text-ki hover:underline"
                  >
                    {x.name}
                  </Link>
                </td>
                <td className="px-3 py-2 text-aura">
                  {typeof x.stars === "number" ? "★".repeat(x.stars) : "—"}
                </td>
                <td className="px-3 py-2 text-muted">{x.rewards[0] ?? "—"}</td>
                <td className="px-3 py-2">
                  <VerifiedBadge lastVerified={x.lastVerified} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
