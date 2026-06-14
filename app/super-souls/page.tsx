import Link from "next/link";
import { getSuperSouls } from "@/lib/content";
import { TierBadge, VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Super Souls" };

export default function Page() {
  const souls = getSuperSouls();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Super Souls <span className="text-base font-normal text-muted">({souls.length})</span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          Equippable passives that trigger situational buffs. Magnitude is the in-game
          effect-strength wording — e.g. (L) large, (M) medium.
        </p>
      </header>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">Super Soul</th>
              <th className="px-3 py-2">Character</th>
              <th className="px-3 py-2">Magnitude</th>
              <th className="px-3 py-2">Tier</th>
              <th className="px-3 py-2">Verified</th>
            </tr>
          </thead>
          <tbody>
            {souls.map((s) => (
              <tr key={s.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2">
                  <Link
                    href={`/super-souls/${s.slug}`}
                    className="font-medium text-ki hover:underline"
                  >
                    {s.name}
                  </Link>
                </td>
                <td className="px-3 py-2 text-muted">{s.character ?? "—"}</td>
                <td className="px-3 py-2">
                  {s.magnitude && s.magnitude !== "-" ? s.magnitude : "—"}
                </td>
                <td className="px-3 py-2">
                  <TierBadge tier={s.tier} />
                </td>
                <td className="px-3 py-2">
                  <VerifiedBadge lastVerified={s.lastVerified} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
