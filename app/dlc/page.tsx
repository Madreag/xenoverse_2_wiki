import Link from "next/link";
import { getDLCs } from "@/lib/content";

export const metadata = { title: "DLC & Updates" };

const typeStyle: Record<string, string> = {
  paid: "border-aura/40 bg-aura/10 text-aura",
  free: "border-good/40 bg-good/10 text-good",
  preorder: "border-time/40 bg-time/10 text-time",
};

export default function Page() {
  const dlcs = getDLCs();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          DLC &amp; Updates <span className="text-base font-normal text-muted">({dlcs.length})</span>
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          The content timeline, newest milestones included. Future Saga Chapter 4 (Summer 2026) is
          the confirmed final DLC; Xenoverse 3 follows in 2027.
        </p>
      </header>

      <ol className="relative space-y-3 border-l border-border pl-5">
        {dlcs.map((d) => (
          <li key={d.slug} className="relative">
            <span
              className={`absolute -left-[1.43rem] top-2 h-2.5 w-2.5 rounded-full border ${
                d.upcoming ? "border-aura bg-void" : "border-ki bg-ki"
              }`}
            />
            <div className="rounded-xl border border-border bg-surface p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs tabular-nums text-muted">{d.releaseDate}</span>
                <span
                  className={`rounded border px-1.5 py-0.5 text-xs ${typeStyle[d.type] ?? typeStyle.paid}`}
                >
                  {d.type}
                </span>
                {d.upcoming && (
                  <span className="rounded border border-aura/40 bg-aura/10 px-1.5 py-0.5 text-xs text-aura">
                    upcoming
                  </span>
                )}
              </div>
              <Link
                href={`/dlc/${d.slug}`}
                className="mt-1 block font-semibold text-ki hover:underline"
              >
                {d.name}
              </Link>
              {d.characters.length > 0 && (
                <p className="mt-1 text-sm text-muted">{d.characters.join(" · ")}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
