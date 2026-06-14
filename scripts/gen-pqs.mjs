// Generates content/parallel-quests/*.md from scripts/data/parallel-quests.json.
// Slug = pq-<number>; skips existing (preserves hand-curated).
import fs from "node:fs";
import path from "node:path";

const data = JSON.parse(
  fs.readFileSync(path.join("scripts", "data", "parallel-quests.json"), "utf8"),
);
const OUT = path.join(process.cwd(), "content", "parallel-quests");
fs.mkdirSync(OUT, { recursive: true });

const q = (v) => JSON.stringify(v ?? "");
let written = 0,
  skipped = 0;
for (const p of data) {
  if (typeof p.number !== "number") continue;
  const slug = `pq-${p.number}`;
  const file = path.join(OUT, `${slug}.md`);
  if (fs.existsSync(file)) {
    skipped++;
    continue;
  }
  const enemies = Array.isArray(p.enemies) ? p.enemies.filter(Boolean) : [];
  const rewards = Array.isArray(p.rewards) ? p.rewards.filter(Boolean) : [];
  const lines = [
    "---",
    `slug: ${q(slug)}`,
    `number: ${p.number}`,
    `name: ${q(p.name || `Parallel Quest ${p.number}`)}`,
    ...(typeof p.stars === "number" ? [`stars: ${p.stars}`] : []),
    ...(enemies.length ? [`enemies: [${enemies.map(q).join(", ")}]`] : []),
    ...(rewards.length ? [`rewards: [${rewards.map(q).join(", ")}]`] : []),
    ...(p.ultimateFinish ? [`ultimateFinish: ${q(p.ultimateFinish)}`] : []),
    `asOfVersion: "1.25.x"`,
    `lastVerified: "2026-06-08"`,
    `confidence: community`,
    `sources: ["https://dbxv2.fandom.com/wiki/Parallel_Quests"]`,
    `generated: true`,
    "---",
    "",
  ];
  fs.writeFileSync(file, lines.join("\n"), "utf8");
  written++;
}
console.log(`pqs: wrote ${written}, skipped(existing) ${skipped}, of ${data.length}`);
