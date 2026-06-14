import Link from "next/link";
import { getMentors } from "@/lib/content";
import { VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Mentors" };

export default function Page() {
  const mentors = getMentors();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Mentors <span className="text-base font-normal text-muted">({mentors.length})</span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          Canon characters who teach signature skills. Maxing a mentor&apos;s friendship unlocks a
          DUAL Ultimate Attack that strengthens with use.
        </p>
      </header>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[680px] text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">Mentor</th>
              <th className="px-3 py-2 text-right">Skills</th>
              <th className="px-3 py-2">DUAL Ultimate</th>
              <th className="px-3 py-2">Availability</th>
              <th className="px-3 py-2">Verified</th>
            </tr>
          </thead>
          <tbody>
            {mentors.map((m) => (
              <tr key={m.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2">
                  <Link href={`/mentors/${m.slug}`} className="font-medium text-ki hover:underline">
                    {m.name}
                  </Link>
                </td>
                <td className="px-3 py-2 text-right tabular-nums text-muted">
                  {m.skillsTaught.length}
                </td>
                <td className="px-3 py-2 text-muted">{m.dualUltimate ?? "—"}</td>
                <td className="px-3 py-2">
                  {m.startingMentor ? (
                    <span className="text-good">Starter</span>
                  ) : (
                    <span className="text-muted">{m.dlc ?? "Base"}</span>
                  )}
                </td>
                <td className="px-3 py-2">
                  <VerifiedBadge lastVerified={m.lastVerified} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
