// Generates content/equipment/*.md from scripts/data/equipment.json.
import fs from "node:fs";
import path from "node:path";

const data = JSON.parse(fs.readFileSync(path.join("scripts", "data", "equipment.json"), "utf8"));
const OUT = path.join(process.cwd(), "content", "equipment");
fs.mkdirSync(OUT, { recursive: true });

const slugify = (s) =>
  s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const q = (v) => JSON.stringify(v ?? "");
const STAT_KEYS = ["health", "ki", "stamina", "basic", "strike", "blast"];

const seen = new Set();
let written = 0;
for (const e of data) {
  if (!e.name) continue;
  const base = slugify(e.name);
  if (!base) continue;
  let slug = base;
  let n = 2;
  while (seen.has(slug)) slug = `${base}-${n++}`;
  seen.add(slug);

  const st = e.stats || {};
  const statLines = STAT_KEYS.filter((k) => typeof st[k] === "number").map((k) => `  ${k}: ${st[k]}`);

  const lines = [
    "---",
    `slug: ${q(slug)}`,
    `name: ${q(e.name)}`,
    `slot: ${q(e.slot || "set")}`,
    ...(e.set ? [`set: ${q(e.set)}`] : []),
    ...(statLines.length ? ["stats:", ...statLines] : []),
    ...(e.race ? [`race: ${q(e.race)}`] : []),
    ...(e.source ? [`source: ${q(e.source)}`] : []),
    `asOfVersion: "1.25.x"`,
    `lastVerified: "2026-06-08"`,
    `confidence: community`,
    `sources: ["https://dbxv2.fandom.com/wiki/Equipment"]`,
    `generated: true`,
    "---",
    "",
  ];
  fs.writeFileSync(path.join(OUT, `${slug}.md`), lines.join("\n"), "utf8");
  written++;
}
console.log(`equipment: wrote ${written} of ${data.length}`);
