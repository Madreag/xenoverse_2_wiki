import Link from "next/link";
import { getEquipment } from "@/lib/content";

export const metadata = { title: "Equipment" };

const cols: [string, "health" | "ki" | "stamina" | "basic" | "strike" | "blast"][] = [
  ["H", "health"],
  ["Ki", "ki"],
  ["St", "stamina"],
  ["Ba", "basic"],
  ["Sk", "strike"],
  ["Bl", "blast"],
];

function Signed({ n }: { n: number | null | undefined }) {
  if (n == null) return <span className="text-muted">—</span>;
  if (n === 0) return <span className="text-muted">0</span>;
  return <span className={n > 0 ? "text-good" : "text-danger"}>{n > 0 ? `+${n}` : n}</span>;
}

export default function Page() {
  const eq = getEquipment();
  const withStats = eq.filter(
    (e) => e.stats && cols.some(([, k]) => typeof e.stats?.[k] === "number"),
  ).length;
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Equipment <span className="text-base font-normal text-muted">({eq.length})</span>
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Clothing sets (4 worn slots) + accessories. {withStats} have numeric stat lines on the
          wiki; the rest are cosmetic / not tabulated. Note: a QQ Bang overrides clothing stats.
        </p>
      </header>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">Item</th>
              <th className="px-3 py-2">Slot</th>
              {cols.map(([label]) => (
                <th key={label} className="px-2 py-2 text-right">
                  {label}
                </th>
              ))}
              <th className="px-3 py-2">Race</th>
            </tr>
          </thead>
          <tbody>
            {eq.map((e) => (
              <tr key={e.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2">
                  <Link
                    href={`/equipment/${e.slug}`}
                    className="font-medium text-ki hover:underline"
                  >
                    {e.name}
                  </Link>
                </td>
                <td className="px-3 py-2 capitalize text-muted">{e.slot}</td>
                {cols.map(([label, k]) => (
                  <td key={label} className="px-2 py-2 text-right tabular-nums">
                    <Signed n={e.stats?.[k]} />
                  </td>
                ))}
                <td className="px-3 py-2 text-muted">{e.race ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
