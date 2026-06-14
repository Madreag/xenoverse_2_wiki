import Link from "next/link";
import { getCharacters } from "@/lib/content";
import { VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Roster (Characters)" };

export default function Page() {
  const chars = getCharacters();
  const slots = chars.reduce((n, c) => n + c.variations.length, 0);
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Roster{" "}
          <span className="text-base font-normal text-muted">
            ({chars.length} characters · {slots} playable slots)
          </span>
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Every playable roster fighter (separate from your Create-a-Character), grouped by
          character. Each fighter&apos;s alternate forms count as distinct roster slots.
        </p>
      </header>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-3 py-2">Character</th>
              <th className="px-3 py-2 text-right">Forms</th>
              <th className="px-3 py-2">Origin</th>
              <th className="px-3 py-2">Source</th>
              <th className="px-3 py-2">Verified</th>
            </tr>
          </thead>
          <tbody>
            {chars.map((c) => (
              <tr key={c.slug} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-3 py-2">
                  <Link
                    href={`/characters/${c.slug}`}
                    className="font-medium text-ki hover:underline"
                  >
                    {c.name}
                  </Link>
                </td>
                <td className="px-3 py-2 text-right tabular-nums">{c.variations.length}</td>
                <td className="px-3 py-2 text-muted">{c.origins.join(", ")}</td>
                <td className="px-3 py-2">
                  {c.inBaseGame ? (
                    <span className="text-good">Base</span>
                  ) : (
                    <span className="text-aura">DLC</span>
                  )}
                </td>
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
