import Link from "next/link";
import { getChallenges } from "@/lib/content";
import { VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Training Challenges" };

export default function Page() {
  const list = getChallenges();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">Training Challenges</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          The Training Ground challenge quests — technique drills (Just Guard, Z-Vanish,
          Vanishing Step, combo strings) that pay out TP Medals and teach the mechanics PvP is
          built on. Found at the Training Ground reception in Conton City.
        </p>
      </header>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">Challenge</th>
              <th className="px-3 py-2">Stars</th>
              <th className="px-3 py-2">Notable reward</th>
              <th className="px-3 py-2">Verified</th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2 tabular-nums text-muted">{c.order}</td>
                <td className="px-3 py-2">
                  <Link href={`/challenges/${c.slug}`} className="font-medium text-ki hover:underline">
                    {c.name}
                  </Link>
                </td>
                <td className="px-3 py-2 text-aura">
                  {typeof c.stars === "number" && c.stars > 0 ? "★".repeat(c.stars) : "—"}
                </td>
                <td className="px-3 py-2 text-muted">{c.rewards[0] ?? "—"}</td>
                <td className="px-3 py-2">
                  <VerifiedBadge lastVerified={c.lastVerified} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
