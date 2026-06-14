import Link from "next/link";
import { getItems } from "@/lib/content";

export const metadata = { title: "Items" };

export default function Page() {
  const items = getItems();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Items <span className="text-base font-normal text-muted">({items.length})</span>
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Recovery & attribute capsules, QQ Bang mixing materials, key items, and Dragon Balls.
        </p>
      </header>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">Item</th>
              <th className="px-3 py-2">Category</th>
              <th className="px-3 py-2">Effect</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2">
                  <Link href={`/items/${it.slug}`} className="font-medium text-ki hover:underline">
                    {it.name}
                  </Link>
                </td>
                <td className="px-3 py-2 text-muted">{it.category}</td>
                <td className="px-3 py-2 text-muted">{it.effect ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
