import Link from "next/link";
import { getSkills } from "@/lib/content";
import { TierBadge, VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Skills" };

const classLabel: Record<string, string> = {
  super: "Super",
  ultimate: "Ultimate",
  evasive: "Evasive",
};

export default function Page() {
  const skills = getSkills();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Skills <span className="text-base font-normal text-muted">({skills.length})</span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          Super / Ultimate / Evasive skills, with the in-game damage % where the source documents it.
          Note: most Fandom skill pages do <em>not</em> list a Ki cost — those are flagged per page
          rather than guessed.
        </p>
      </header>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">Skill</th>
              <th className="px-3 py-2">Class</th>
              <th className="px-3 py-2">Element</th>
              <th className="px-3 py-2">Damage</th>
              <th className="px-3 py-2 text-right">Hits</th>
              <th className="px-3 py-2">Tier</th>
              <th className="px-3 py-2">Verified</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((s) => (
              <tr key={s.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2">
                  <Link href={`/skills/${s.slug}`} className="font-medium text-ki hover:underline">
                    {s.name}
                  </Link>
                </td>
                <td className="px-3 py-2 text-muted">{classLabel[s.class] ?? s.class}</td>
                <td className="px-3 py-2 capitalize text-muted">
                  {s.element === "none" ? "—" : s.element}
                </td>
                <td className="px-3 py-2 tabular-nums">{s.damage ?? "—"}</td>
                <td className="px-3 py-2 text-right tabular-nums">{s.hits ?? "—"}</td>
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
