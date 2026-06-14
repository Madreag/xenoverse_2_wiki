import Link from "next/link";
import { CURRENT_VERSION } from "@/lib/version";
import {
  getRaces,
  getTransformations,
  getSkills,
  getSuperSouls,
  getMentors,
  getQQBangs,
  getDLCs,
  getPatchNotes,
  getParallelQuests,
  getGameModes,
  getGuides,
  getGlossary,
  getCharacters,
  getEquipment,
  getItems,
} from "@/lib/content";

export default function Home() {
  const cards: { href: string; title: string; count: number | null; desc: string }[] = [
    {
      href: "/transformations",
      title: "Transformations",
      count: getTransformations().length,
      desc: "Awoken Skills with exact, current stat modifiers, unlocks, and tiers.",
    },
    {
      href: "/races",
      title: "Races",
      count: getRaces().length,
      desc: "The 5 CaC races — passives, stat tendencies, and the forms they unlock.",
    },
    {
      href: "/skills",
      title: "Skills",
      count: getSkills().length,
      desc: "Super / Ultimate / Evasive skills with properties and pierce/armor tags.",
    },
    {
      href: "/super-souls",
      title: "Super Souls",
      count: getSuperSouls().length,
      desc: "Passive buffs with S–XXL magnitudes, triggers, and build use.",
    },
    {
      href: "/mentors",
      title: "Mentors",
      count: getMentors().length,
      desc: "The full roster — skills taught and max-friendship DUAL Ultimates.",
    },
    {
      href: "/qq-bangs",
      title: "QQ Bangs",
      count: getQQBangs().length,
      desc: "Meta stat spreads, recipes, and the ×4 stat-override mechanic.",
    },
    {
      href: "/dlc",
      title: "DLC & Updates",
      count: getDLCs().length,
      desc: "The full content timeline through the Summer 2026 final DLC.",
    },
    {
      href: "/patches",
      title: "Patch Notes",
      count: getPatchNotes().length,
      desc: "Version history and level-cap raises, newest first.",
    },
    {
      href: "/parallel-quests",
      title: "Parallel Quests",
      count: getParallelQuests().length,
      desc: "The farming loop — reward-defining PQs and Ultimate Finishes.",
    },
    {
      href: "/characters",
      title: "Roster",
      count: getCharacters().length,
      desc: "Every playable fighter (144 slots), grouped by character with their forms.",
    },
    {
      href: "/equipment",
      title: "Equipment",
      count: getEquipment().length,
      desc: "Clothing sets (4 slots) + accessories, with stat lines where the wiki lists them.",
    },
    {
      href: "/items",
      title: "Items",
      count: getItems().length,
      desc: "Recovery/attribute capsules, QQ Bang mixing materials, key items, Dragon Balls.",
    },
    {
      href: "/game-modes",
      title: "Game Modes",
      count: getGameModes().length,
      desc: "Story, the farming loop, co-op raids, Hero Colosseum, and PvP.",
    },
    {
      href: "/guides",
      title: "Guides",
      count: getGuides().length,
      desc: "Meta & strategy — PvP stamina wars, PvE melt builds, and tier lists.",
    },
    {
      href: "/glossary",
      title: "Glossary",
      count: getGlossary().length,
      desc: "The vocabulary of XV2 combat and systems, linked throughout.",
    },
    {
      href: "/stats",
      title: "Stats & Leveling",
      count: null,
      desc: "The 6 attributes, damage scaling, caps, and the 557-point economy.",
    },
  ];

  return (
    <div className="space-y-12">
      <section className="rounded-2xl border border-border bg-gradient-to-br from-surface to-void p-8">
        <p className="text-xs uppercase tracking-widest text-time">The Scroll of Eternity</p>
        <h1 className="mt-2 max-w-2xl text-3xl font-bold sm:text-4xl">
          The complete, <span className="text-ki">current</span> Dragon Ball Xenoverse 2 knowledge
          base.
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Stats, gear, skills, transformations, mentors, builds, and meta — re-verified against the
          latest patch and built to be read by humans and AI agents alike.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link
            href="/transformations"
            className="rounded-lg bg-ki px-4 py-2 font-medium text-void hover:opacity-90"
          >
            Browse transformations
          </Link>
          <Link href="/stats" className="rounded-lg border border-border px-4 py-2 hover:bg-surface-2">
            How stats work
          </Link>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-surface/40 p-4 text-sm">
        <span className="text-aura">● Live patch:</span>{" "}
        <span className="text-ink">{CURRENT_VERSION.era}</span>{" "}
        <span className="text-muted">
          ({CURRENT_VERSION.releaseDate}) — Lv {CURRENT_VERSION.levelCap} cap,{" "}
          {CURRENT_VERSION.attributePoints} attribute points, {CURRENT_VERSION.maxKiBars} Ki bars.
        </span>
        <div className="mt-1 text-xs text-muted">
          Next: {CURRENT_VERSION.nextDlc}. Then: {CURRENT_VERSION.sequel}.
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Databases</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-ki/50"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-semibold group-hover:text-ki">{c.title}</h3>
                <span className="text-xs text-muted">
                  {c.count === null ? "reference" : `${c.count}`}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">{c.desc}</p>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">
          Coming next: a ⌘K smart search across everything, and an interactive Build Planner.
        </p>
      </section>
    </div>
  );
}
