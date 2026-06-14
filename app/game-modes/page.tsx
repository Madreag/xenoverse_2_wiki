import Link from "next/link";
import { getGameModes } from "@/lib/content";

export const metadata = { title: "Game Modes" };

const catLabel: Record<string, string> = {
  story: "Story",
  farming: "Farming",
  "co-op": "Co-op",
  minigame: "Mini-game",
  pvp: "PvP",
  hub: "Hub",
};

export default function Page() {
  const modes = getGameModes();
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">
          Game Modes <span className="text-base font-normal text-muted">({modes.length})</span>
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Everything you can do as a Time Patroller — the story, the farming loop, co-op, the
          mini-game, and PvP.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {modes.map((m) => (
          <Link
            key={m.slug}
            href={`/game-modes/${m.slug}`}
            className="group rounded-xl border border-border bg-surface p-5 hover:border-ki/50"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-semibold group-hover:text-ki">{m.name}</h2>
              <span className="rounded border border-border bg-surface-2 px-1.5 py-0.5 text-xs text-muted">
                {catLabel[m.category] ?? m.category}
              </span>
            </div>
            {m.summary && <p className="mt-2 text-sm text-muted">{m.summary}</p>}
            {m.players && <p className="mt-2 text-xs text-muted">Players: {m.players}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
