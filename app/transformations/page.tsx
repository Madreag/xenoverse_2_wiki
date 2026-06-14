import Link from "next/link";
import { getTransformations } from "@/lib/content";
import { fmtPct, TierBadge, VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Transformations" };

const catLabel: Record<string, string> = {
  saiyan: "Saiyan",
  universal: "Universal",
  "race-exclusive": "Race-exclusive",
  "cast-exclusive": "Cast-exclusive",
};

export default function Page() {
  const forms = getTransformations();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Transformations <span className="text-base font-normal text-muted">({forms.length})</span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          Awoken Skills with current stat modifiers. Percentages are damage/defense modifiers; Ki is
          the activation gate.
        </p>
      </header>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">Form</th>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2 text-right">Ki</th>
              <th className="px-3 py-2 text-right">Strike</th>
              <th className="px-3 py-2 text-right">Blast</th>
              <th className="px-3 py-2">Tier</th>
              <th className="px-3 py-2">Verified</th>
            </tr>
          </thead>
          <tbody>
            {forms.map((t) => (
              <tr key={t.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2">
                  <Link
                    href={`/transformations/${t.slug}`}
                    className="font-medium text-ki hover:underline"
                  >
                    {t.name}
                  </Link>
                </td>
                <td className="px-3 py-2 text-muted">{catLabel[t.category] ?? t.category}</td>
                <td className="px-3 py-2 text-right tabular-nums">{t.kiCost ?? "—"}</td>
                <td className="px-3 py-2 text-right tabular-nums">{fmtPct(t.strikeAtk)}</td>
                <td className="px-3 py-2 text-right tabular-nums">{fmtPct(t.blastAtk)}</td>
                <td className="px-3 py-2">
                  <TierBadge tier={t.tier} />
                </td>
                <td className="px-3 py-2">
                  <VerifiedBadge lastVerified={t.lastVerified} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
