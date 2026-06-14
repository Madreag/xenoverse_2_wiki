// Generates content/items/*.md from scripts/data/items.json.
import fs from "node:fs";
import path from "node:path";

const data = JSON.parse(fs.readFileSync(path.join("scripts", "data", "items.json"), "utf8"));
const OUT = path.join(process.cwd(), "content", "items");
fs.mkdirSync(OUT, { recursive: true });

const slugify = (s) =>
  s.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const q = (v) => JSON.stringify(v ?? "");

const seen = new Set();
let written = 0;
for (const it of data) {
  if (!it.name) continue;
  const base = slugify(it.name);
  if (!base) continue;
  let slug = base;
  let n = 2;
  while (seen.has(slug)) slug = `${base}-${n++}`;
  seen.add(slug);

  const lines = [
    "---",
    `slug: ${q(slug)}`,
    `name: ${q(it.name)}`,
    `category: ${q(it.category || "Item")}`,
    ...(it.effect ? [`effect: ${q(it.effect)}`] : []),
    ...(it.source ? [`source: ${q(it.source)}`] : []),
    `asOfVersion: "1.25.x"`,
    `lastVerified: "2026-06-08"`,
    `confidence: community`,
    `sources: ["https://dbxv2.fandom.com/wiki/QQ_Bang", "https://dbxenoverse.fandom.com/wiki/Mix_Shop"]`,
    `generated: true`,
    "---",
    "",
  ];
  fs.writeFileSync(path.join(OUT, `${slug}.md`), lines.join("\n"), "utf8");
  written++;
}
console.log(`items: wrote ${written} of ${data.length}`);
