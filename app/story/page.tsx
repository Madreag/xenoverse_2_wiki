import Link from "next/link";
import { getStoryChapters } from "@/lib/content";
import { VerifiedBadge } from "@/components/ui";

export const metadata = { title: "Story" };

export default function Page() {
  const chapters = getStoryChapters();
  const arcs = new Map<string, typeof chapters>();
  for (const c of chapters) {
    const key = c.arc ?? "Other";
    if (!arcs.has(key)) arcs.set(key, []);
    arcs.get(key)!.push(c);
  }
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold">Story</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Every story campaign in the game — the base Time Patrol saga, the DLC story chapters,
          the XV1 retelling (Legend Patrol), and the side story arcs. Story progress is the
          master unlock gate: it opens Parallel Quests, shops, mentors, transformations, and
          Conton City itself.
        </p>
      </header>

      {[...arcs.entries()].map(([arc, list]) => (
        <section key={arc}>
          <h2 className="mb-3 text-lg font-semibold text-aura">{arc}</h2>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-surface-2 text-left text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-3 py-2">#</th>
                  <th className="px-3 py-2">Chapter</th>
                  <th className="px-3 py-2">Quests</th>
                  <th className="px-3 py-2">Verified</th>
                </tr>
              </thead>
              <tbody>
                {list.map((c) => (
                  <tr key={c.slug} className="border-t border-border hover:bg-surface-2/50">
                    <td className="px-3 py-2 tabular-nums text-muted">{c.order}</td>
                    <td className="px-3 py-2">
                      <Link href={`/story/${c.slug}`} className="font-medium text-ki hover:underline">
                        {c.name}
                      </Link>
                    </td>
                    <td className="px-3 py-2 text-muted">{c.quests.length}</td>
                    <td className="px-3 py-2">
                      <VerifiedBadge lastVerified={c.lastVerified} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
