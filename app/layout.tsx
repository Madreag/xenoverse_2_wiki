import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { CURRENT_VERSION } from "@/lib/version";

export const metadata: Metadata = {
  title: {
    default: "Xenoverse 2 Codex",
    template: "%s · Xenoverse 2 Codex",
  },
  description:
    "The complete, current Dragon Ball Xenoverse 2 knowledge base — races, stats, skills, transformations, builds, and meta. Built for humans and AI.",
};

const nav = [
  { href: "/races", label: "Races" },
  { href: "/transformations", label: "Transformations" },
  { href: "/skills", label: "Skills" },
  { href: "/super-souls", label: "Super Souls" },
  { href: "/mentors", label: "Mentors" },
  { href: "/qq-bangs", label: "QQ Bangs" },
  { href: "/equipment", label: "Equipment" },
  { href: "/items", label: "Items" },
  { href: "/stats", label: "Stats" },
  { href: "/dlc", label: "DLC" },
  { href: "/patches", label: "Patches" },
  { href: "/parallel-quests", label: "PQs" },
  { href: "/story", label: "Story" },
  { href: "/expert-missions", label: "Expert Missions" },
  { href: "/raids", label: "Raids" },
  { href: "/time-rifts", label: "Time Rifts" },
  { href: "/challenges", label: "Challenges" },
  { href: "/characters", label: "Roster" },
  { href: "/game-modes", label: "Modes" },
  { href: "/guides", label: "Guides" },
  { href: "/glossary", label: "Glossary" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="sticky top-0 z-50 border-b border-border bg-surface/70 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
            <Link href="/" className="font-semibold tracking-tight">
              <span className="text-aura">⌬</span> <span className="text-ki">Xenoverse 2 Codex</span>
            </Link>
            <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="transition-colors hover:text-ink">
                  {n.label}
                </Link>
              ))}
            </nav>
            <span className="ml-auto hidden text-xs text-muted sm:inline">
              patch {CURRENT_VERSION.patch} · Lv {CURRENT_VERSION.levelCap} · {CURRENT_VERSION.attributePoints} pts
            </span>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-6xl px-4 py-10 text-xs leading-relaxed text-muted">
          Data current as of {CURRENT_VERSION.era} ({CURRENT_VERSION.releaseDate}). Facts are
          re-derived from public sources and cited per page. A fan project; not affiliated with
          Bandai Namco or Dimps.
        </footer>
      </body>
    </html>
  );
}
