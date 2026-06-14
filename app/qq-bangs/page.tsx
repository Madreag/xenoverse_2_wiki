import Link from "next/link";
import { getQQBangs } from "@/lib/content";
import { TierBadge, VerifiedBadge } from "@/components/ui";

export const metadata = { title: "QQ Bangs" };

function Signed({ n }: { n: number }) {
  if (n === 0) return <span className="text-muted">0</span>;
  return <span className={n > 0 ? "text-good" : "text-danger"}>{n > 0 ? `+${n}` : n}</span>;
}

const cols: [string, "health" | "ki" | "stamina" | "basic" | "strike" | "blast"][] = [
  ["HP", "health"],
  ["Ki", "ki"],
  ["Stam", "stamina"],
  ["Basic", "basic"],
  ["Strike", "strike"],
  ["Blast", "blast"],
];

export default function Page() {
  const bangs = getQQBangs();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          QQ Bangs <span className="text-base font-normal text-muted">({bangs.length})</span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          Crafted items that override all clothing stats. Values are per-stat arrows (−5 to +5);
          each applies across 4 gear slots, so a +5 is effectively +20 on the sheet.
        </p>
      </header>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[680px] text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">QQ Bang</th>
              {cols.map(([label]) => (
                <th key={label} className="px-3 py-2 text-right">
                  {label}
                </th>
              ))}
              <th className="px-3 py-2">Tier</th>
              <th className="px-3 py-2">Verified</th>
            </tr>
          </thead>
          <tbody>
            {bangs.map((q) => (
              <tr key={q.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2">
                  <Link href={`/qq-bangs/${q.slug}`} className="font-medium text-ki hover:underline">
                    {q.name}
                  </Link>
                </td>
                {cols.map(([label, key]) => (
                  <td key={label} className="px-3 py-2 text-right tabular-nums">
                    <Signed n={q.stats[key]} />
                  </td>
                ))}
                <td className="px-3 py-2">
                  <TierBadge tier={q.tier} />
                </td>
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
