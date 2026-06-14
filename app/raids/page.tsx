import Link from "next/link";
import { getRaids } from "@/lib/content";
import { VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Raid Quests" };

export default function Page() {
  const raids = getRaids();
  const groups: { key: string; label: string; blurb: string }[] = [
    {
      key: "raid-quest",
      label: "Raid Quests (current rotation pool)",
      blurb:
        "The modern raid system: limited-time events where everyone fights a shared raid boss for damage-milestone rewards. Each raid also has a Lite version for lower-level patrollers.",
    },
    {
      key: "raid-event",
      label: "Legacy Raid Events",
      blurb: "The original online raid events introduced with the Hero Colosseum era.",
    },
    { key: "special", label: "Special raids", blurb: "One-off community raid events." },
  ];
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold">Raid Quests</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Limited-time co-op boss events that rotate on a schedule. Participation and damage
          milestones pay out exclusive Super Souls, clothing, and accessories — many items in the
          game can ONLY be obtained while a raid is live (they later reappear in the TP Medal
          Shop rotation).
        </p>
      </header>

      {groups.map((g) => {
        const list = raids.filter((r) => r.generation === g.key);
        if (list.length === 0) return null;
        return (
          <section key={g.key}>
            <h2 className="mb-1 text-lg font-semibold text-aura">{g.label}</h2>
            <p className="mb-3 max-w-2xl text-xs text-muted">{g.blurb}</p>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[640px] text-sm">
                <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-3 py-2">Raid</th>
                    <th className="px-3 py-2">Boss</th>
                    <th className="px-3 py-2">Lite ver.</th>
                    <th className="px-3 py-2">Verified</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((r) => (
                    <tr key={r.slug} className="border-t border-border hover:bg-surface-2/50">
                      <td className="px-3 py-2">
                        <Link href={`/raids/${r.slug}`} className="font-medium text-ki hover:underline">
                          {r.name}
                        </Link>
                      </td>
                      <td className="px-3 py-2 text-muted">{r.boss ?? "—"}</td>
                      <td className="px-3 py-2 text-muted">{r.hasLite ? "Yes" : "—"}</td>
                      <td className="px-3 py-2">
                        <VerifiedBadge lastVerified={r.lastVerified} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}
