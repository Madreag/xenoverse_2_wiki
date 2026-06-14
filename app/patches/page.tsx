import Link from "next/link";
import { getPatchNotes } from "@/lib/content";

export const metadata = { title: "Patch Notes" };

const typeStyle: Record<string, string> = {
  launch: "border-time/40 bg-time/10 text-time",
  major: "border-aura/40 bg-aura/10 text-aura",
  balance: "border-danger/40 bg-danger/10 text-danger",
  content: "border-ki/40 bg-ki/10 text-ki",
};

export default function Page() {
  const patches = getPatchNotes();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Patch Notes <span className="text-base font-normal text-muted">({patches.length})</span>
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Version &amp; update history, newest first — major free updates, level-cap raises, and
          balance passes. Itemized 2024–2026 balance changelogs are sparse/community-translated.
        </p>
      </header>

      <ol className="space-y-3">
        {patches.map((p) => (
          <li key={p.slug} className="rounded-xl border border-border bg-surface p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs tabular-nums text-muted">{p.releaseDate}</span>
              <span
                className={`rounded border px-1.5 py-0.5 text-xs ${typeStyle[p.type] ?? typeStyle.content}`}
              >
                {p.type}
              </span>
              {typeof p.levelCap === "number" && (
                <span className="rounded border border-good/40 bg-good/10 px-1.5 py-0.5 text-xs text-good">
                  Lv cap → {p.levelCap}
                </span>
              )}
            </div>
            <Link
              href={`/patches/${p.slug}`}
              className="mt-1 block font-semibold text-ki hover:underline"
            >
              {p.version}
              {p.headline ? ` — ${p.headline}` : ""}
            </Link>
            {p.summary && <p className="mt-1 text-sm text-muted">{p.summary}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
