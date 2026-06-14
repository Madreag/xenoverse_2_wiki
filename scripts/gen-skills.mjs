// Generates content/skills/*.md from scripts/data/skills.json.
// Skips slugs that already exist (preserves hand-curated). Dedupes within the run.
import fs from "node:fs";
import path from "node:path";

const data = JSON.parse(fs.readFileSync(path.join("scripts", "data", "skills.json"), "utf8"));
const OUT = path.join(process.cwd(), "content", "skills");
fs.mkdirSync(OUT, { recursive: true });

const slugify = (s) =>
  s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const q = (v) => JSON.stringify(v ?? "");
const CLASSES = ["super", "ultimate", "evasive"];
const ELEMENTS = ["strike", "ki", "none"];

const seen = new Set();
let written = 0,
  skipped = 0,
  dropped = 0;
for (const s of data) {
  if (!s.name || !CLASSES.includes(s.class)) {
    dropped++;
    continue;
  }
  let slug = slugify(s.name);
  if (!slug) {
    dropped++;
    continue;
  }
  if (seen.has(slug)) slug = `${slug}-${s.class}`;
  if (seen.has(slug)) {
    dropped++;
    continue;
  }
  seen.add(slug);
  const file = path.join(OUT, `${slug}.md`);
  if (fs.existsSync(file)) {
    skipped++;
    continue;
  }
  const el = ELEMENTS.includes(s.element) ? s.element : "none";
  const lines = [
    "---",
    `slug: ${q(slug)}`,
    `name: ${q(s.name)}`,
    `class: ${q(s.class)}`,
    `element: ${q(el)}`,
    ...(typeof s.ki === "number" ? [`kiCost: ${s.ki}`] : []),
    ...(s.damage ? [`damage: ${q(s.damage)}`] : []),
    ...(typeof s.hits === "number" ? [`hits: ${s.hits}`] : []),
    ...(s.source ? [`source: ${q(s.source)}`] : []),
    `asOfVersion: "1.25.x"`,
    `lastVerified: "2026-06-08"`,
    `confidence: community`,
    `sources: ["https://dbxv2.fandom.com/wiki/Super_Attack", "https://dbxv2.fandom.com/wiki/Ultimate_Attack", "https://dbxv2.fandom.com/wiki/Evasive_Skill"]`,
    `generated: true`,
    "---",
    "",
  ];
  fs.writeFileSync(file, lines.join("\n"), "utf8");
  written++;
}
console.log(
  `skills: wrote ${written}, skipped(existing) ${skipped}, dropped ${dropped}, of ${data.length}`,
);
