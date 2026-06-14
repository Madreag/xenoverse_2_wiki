// Generates content/super-souls/*.md from scripts/data/super-souls.json.
// Skips slugs that already exist (preserves hand-curated rich entries).
import fs from "node:fs";
import path from "node:path";

const data = JSON.parse(fs.readFileSync(path.join("scripts", "data", "super-souls.json"), "utf8"));
const OUT = path.join(process.cwd(), "content", "super-souls");
fs.mkdirSync(OUT, { recursive: true });

const slugify = (s) =>
  s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const q = (v) => JSON.stringify(v ?? "");

const seen = new Set();
let written = 0,
  skipped = 0;
for (const s of data) {
  if (!s.name) continue;
  const slug = slugify(s.name);
  if (!slug || seen.has(slug)) continue;
  seen.add(slug);
  const file = path.join(OUT, `${slug}.md`);
  if (fs.existsSync(file)) {
    skipped++;
    continue;
  }
  const lines = [
    "---",
    `slug: ${q(slug)}`,
    `name: ${q(s.name)}`,
    ...(s.character ? [`character: ${q(s.character)}`] : []),
    `effect: ${q(s.effect || "(no combat effect listed — grants only a Ki Blast type / Limit Burst)")}`,
    `magnitude: ${q(s.magnitude || "-")}`,
    ...(s.trigger ? [`trigger: ${q(s.trigger)}`] : []),
    ...(s.source ? [`source: ${q(s.source)}`] : []),
    `asOfVersion: "1.25.x"`,
    `lastVerified: "2026-06-08"`,
    `confidence: community`,
    `sources: ["https://dbxv2.fandom.com/wiki/Super_Soul"]`,
    `generated: true`,
    "---",
    "",
  ];
  fs.writeFileSync(file, lines.join("\n"), "utf8");
  written++;
}
console.log(`souls: wrote ${written}, skipped(existing) ${skipped}, of ${data.length}`);
