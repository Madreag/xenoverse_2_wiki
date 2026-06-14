// Generates content/characters/*.md from the verified roster (144 slots),
// grouped by base character. Re-runnable. Source: dbxv2.fandom.com/wiki/Characters.
import fs from "node:fs";
import path from "node:path";

const ROSTER = [
  { b: "Trunks", r: "Trunks (Future)", o: "Z", s: "Base" },
  { b: "Trunks", r: "Trunks (GT)", o: "GT", s: "Base" },
  { b: "Goku", r: "Goku", o: "Z", s: "Base" },
  { b: "Goku", r: "Goku (Super Saiyan God)", o: "Super", s: "Base" },
  { b: "Trunks", r: "Trunks (Kid)", o: "Z", s: "Base" },
  { b: "Goku", r: "SSGSS Goku", o: "Super", s: "Base" },
  { b: "Goku", r: "Goku (GT)", o: "GT", s: "Base" },
  { b: "Goku", r: "Goku (Super Saiyan 4)", o: "GT", s: "Base" },
  { b: "Gohan", r: "Gohan (Kid)", o: "Z", s: "Base" },
  { b: "Gohan", r: "Gohan (Teen)", o: "Z", s: "Base" },
  { b: "Gohan", r: "Gohan (Adult)", o: "Z", s: "Base" },
  { b: "Gohan", r: "Great Saiyaman", o: "Z", s: "Base" },
  { b: "Gohan", r: "Gohan (Future)", o: "Z", s: "Base" },
  { b: "Goten", r: "Goten", o: "Z", s: "Base" },
  { b: "Piccolo", r: "Piccolo", o: "Z", s: "Base" },
  { b: "Krillin", r: "Krillin", o: "Z", s: "Base" },
  { b: "Tien", r: "Tien", o: "Z", s: "Base" },
  { b: "Yamcha", r: "Yamcha", o: "Z", s: "Base" },
  { b: "Yamcha", r: "Yamcha (Supervillain)", o: "Z", s: "Base" },
  { b: "Saibaman", r: "Saibaman", o: "Z", s: "Base" },
  { b: "Raditz", r: "Raditz", o: "Z", s: "Base" },
  { b: "Nappa", r: "Nappa", o: "Z", s: "Base" },
  { b: "Vegeta", r: "Vegeta", o: "Z", s: "Base" },
  { b: "Vegeta", r: "Prince of Destruction Vegeta", o: "Super", s: "Base" },
  { b: "Vegeta", r: "SSGSS Vegeta", o: "Super", s: "Base" },
  { b: "Vegeta", r: "Vegeta (Super Saiyan 4)", o: "GT", s: "Base" },
  { b: "Zarbon", r: "Zarbon", o: "Z", s: "Base" },
  { b: "Dodoria", r: "Dodoria", o: "Z", s: "Base" },
  { b: "Nail", r: "Nail", o: "Z", s: "Base" },
  { b: "Guldo", r: "Guldo", o: "Z", s: "Base" },
  { b: "Recoome", r: "Recoome", o: "Z", s: "Base" },
  { b: "Burter", r: "Burter", o: "Z", s: "Base" },
  { b: "Jeice", r: "Jeice", o: "Z", s: "Base" },
  { b: "Ginyu", r: "Captain Ginyu", o: "Z", s: "Base" },
  { b: "Appule", r: "Appule", o: "Z", s: "Base" },
  { b: "Turles", r: "Turles", o: "Movie", s: "Base" },
  { b: "Lord Slug", r: "Lord Slug", o: "Movie", s: "Base" },
  { b: "Raspberry", r: "Raspberry", o: "Z", s: "Base" },
  { b: "Frieza", r: "Frieza (1st Form)", o: "Z", s: "Base" },
  { b: "Frieza", r: "Frieza (Final Form)", o: "Z", s: "Base" },
  { b: "Frieza", r: "Frieza (Full Power)", o: "Z", s: "Base" },
  { b: "Frieza", r: "Golden Frieza", o: "Super", s: "Base" },
  { b: "Frieza", r: "Golden Frieza (Supervillain)", o: "Super", s: "Base" },
  { b: "Cooler", r: "Cooler (Fourth Form)", o: "Movie", s: "Base" },
  { b: "Cooler", r: "Cooler (Final Form)", o: "Movie", s: "Base" },
  { b: "Cooler", r: "Metal Cooler", o: "Movie", s: "Base" },
  { b: "Cooler", r: "Metal Cooler (Supervillain)", o: "Movie", s: "Base" },
  { b: "Android 16", r: "Android 16", o: "Z", s: "Base" },
  { b: "Android 17", r: "Android 17", o: "Z", s: "Base" },
  { b: "Android 17", r: "Super 17", o: "GT", s: "Base" },
  { b: "Android 18", r: "Android 18", o: "Z", s: "Base" },
  { b: "Cell", r: "Cell (First Form)", o: "Z", s: "Base" },
  { b: "Cell", r: "Cell (Perfect)", o: "Z", s: "Base" },
  { b: "Cell", r: "Cell (Full Power)", o: "Z", s: "Base" },
  { b: "Cell", r: "Cell (Full Power) Supervillain", o: "Z", s: "Base" },
  { b: "Cell", r: "Cell Jr.", o: "Z", s: "Base" },
  { b: "Hercule", r: "Hercule", o: "Z", s: "Base" },
  { b: "Videl", r: "Videl", o: "Z", s: "Base" },
  { b: "Videl", r: "Great Saiyaman 2", o: "Z", s: "Base" },
  { b: "Buu", r: "Majin Buu", o: "Z", s: "Base" },
  { b: "Buu", r: "Super Buu", o: "Z", s: "Base" },
  { b: "Buu", r: "Kid Buu", o: "Z", s: "Base" },
  { b: "Buu", r: "Kid Buu (Supervillain)", o: "Z", s: "Base" },
  { b: "Janemba", r: "Janemba", o: "Movie", s: "Base" },
  { b: "Janemba", r: "Janemba (Supervillain)", o: "Movie", s: "Base" },
  { b: "Broly", r: "Broly", o: "Movie", s: "Base" },
  { b: "Broly", r: "Broly (Supervillain)", o: "Movie", s: "Base" },
  { b: "Gotenks", r: "Gotenks", o: "Z", s: "Base" },
  { b: "Vegito", r: "Vegito", o: "Z", s: "Base" },
  { b: "Gogeta", r: "Gogeta (Super Saiyan)", o: "Movie", s: "Base" },
  { b: "Gogeta", r: "Gogeta (Super Saiyan 4)", o: "GT", s: "Base" },
  { b: "Beerus", r: "God of Destruction Beerus", o: "Super", s: "Base" },
  { b: "Whis", r: "Whis", o: "Super", s: "Base" },
  { b: "Jaco", r: "Jaco", o: "Super", s: "Base" },
  { b: "Nuova Shenron", r: "Nuova Shenron", o: "GT", s: "Base" },
  { b: "Eis Shenron", r: "Eis Shenron", o: "GT", s: "Base" },
  { b: "Omega Shenron", r: "Omega Shenron", o: "GT", s: "Base" },
  { b: "Omega Shenron", r: "Omega Shenron (Supervillain)", o: "GT", s: "Base" },
  { b: "Pan", r: "Pan", o: "GT", s: "Base" },
  { b: "Bardock", r: "Bardock", o: "Z", s: "Base" },
  { b: "Bardock", r: "Masked Saiyan", o: "Xenoverse-original", s: "Base" },
  { b: "Towa", r: "Towa", o: "Xenoverse-original", s: "Base" },
  { b: "Mira", r: "Mira", o: "Xenoverse-original", s: "Base" },
  { b: "Mira", r: "Mira (Supervillain)", o: "Xenoverse-original", s: "Base" },
  { b: "Trunks", r: "Future Trunks", o: "Super", s: "Base" },
  { b: "Goku Black", r: "Goku Black", o: "Super", s: "Preorder Bonus" },
  { b: "Frost", r: "Frost", o: "Super", s: "Super Pack 1" },
  { b: "Cabba", r: "Cabba", o: "Super", s: "Super Pack 1" },
  { b: "Hit", r: "Hit", o: "Super", s: "Super Pack 1" },
  { b: "Champa", r: "God of Destruction Champa", o: "Super", s: "Super Pack 2" },
  { b: "Vados", r: "Vados", o: "Super", s: "Super Pack 2" },
  { b: "Bojack", r: "Bojack", o: "Movie", s: "Super Pack 3" },
  { b: "Goku Black", r: "Rosé Goku Black", o: "Super", s: "Super Pack 3" },
  { b: "Zamasu", r: "Zamasu", o: "Super", s: "Super Pack 3" },
  { b: "Zamasu", r: "Fused Zamasu", o: "Super", s: "Super Pack 4" },
  { b: "Vegito", r: "SSGSS Vegito", o: "Super", s: "Super Pack 4" },
  { b: "Buu", r: "Majin Buu (Gohan Absorbed)", o: "Z", s: "Extra Pack 1" },
  { b: "Dabura", r: "Dabura", o: "Z", s: "Extra Pack 1" },
  { b: "Android 13", r: "Android 13", o: "Movie", s: "Extra Pack 1" },
  { b: "Tapion", r: "Tapion", o: "Movie", s: "Extra Pack 1" },
  { b: "Android 17", r: "Android 17 (DB Super)", o: "Super", s: "Extra Pack 2" },
  { b: "Jiren", r: "Jiren", o: "Super", s: "Extra Pack 2" },
  { b: "Goku", r: "Goku (Ultra Instinct)", o: "Super", s: "Extra Pack 2" },
  { b: "Fu", r: "Fu", o: "Heroes", s: "Extra Pack 2" },
  { b: "Kefla", r: "Kefla (Super Saiyan)", o: "Super", s: "Extra Pack 3" },
  { b: "Baby", r: "Super Baby 2", o: "GT", s: "Extra Pack 3" },
  { b: "Gogeta", r: "SSGSS Gogeta", o: "Super", s: "Extra Pack 4" },
  { b: "Broly", r: "Broly (Full Power Super Saiyan)", o: "Super", s: "Extra Pack 4" },
  { b: "Ribrianne", r: "Ribrianne", o: "Super", s: "Ultra Pack 1" },
  { b: "Vegeta", r: "SSGSS Vegeta (Evolved)", o: "Super", s: "Ultra Pack 1" },
  { b: "Vegeta", r: "Vegeta (Super Saiyan God)", o: "Super", s: "Ultra Pack 1" },
  { b: "Buu", r: "Majuub", o: "GT", s: "Ultra Pack 2" },
  { b: "Android 21", r: "Android 21", o: "Super", s: "Ultra Pack 2" },
  { b: "Pikkon", r: "Pikkon", o: "Z", s: "Legendary Pack 1" },
  { b: "Toppo", r: "Toppo (God of Destruction)", o: "Super", s: "Legendary Pack 1" },
  { b: "Jiren", r: "Jiren (Full Power)", o: "Super", s: "Legendary Pack 2" },
  { b: "Gogeta", r: "Gogeta (DB Super)", o: "Super", s: "Legendary Pack 2" },
  { b: "Caulifla", r: "Caulifla (Super Saiyan 2)", o: "Super", s: "Legendary Pack 2" },
  { b: "Kale", r: "Kale (Super Saiyan 2)", o: "Super", s: "Legendary Pack 2" },
  { b: "Goku", r: "Goku (Ultra Instinct -Sign-)", o: "Super", s: "Conton City Vote Pack" },
  { b: "Dyspo", r: "Dyspo", o: "Super", s: "Conton City Vote Pack" },
  { b: "Vegeta", r: "Vegeta (GT)", o: "GT", s: "Conton City Vote Pack" },
  { b: "Gamma 1", r: "Gamma 1", o: "Super", s: "Hero of Justice Pack 1" },
  { b: "Gamma 2", r: "Gamma 2", o: "Super", s: "Hero of Justice Pack 1" },
  { b: "Gohan", r: "Gohan (DBS Super Hero)", o: "Super", s: "Hero of Justice Pack 1" },
  { b: "Gohan", r: "Gohan (Beast)", o: "Super", s: "Hero of Justice Pack 2" },
  { b: "Piccolo", r: "Piccolo (Power Awakening)", o: "Super", s: "Hero of Justice Pack 2" },
  { b: "Piccolo", r: "Orange Piccolo", o: "Super", s: "Hero of Justice Pack 2" },
  { b: "Android 18", r: "Android 18 (DB Super)", o: "Super", s: "Future Saga Chapter 1" },
  { b: "Videl", r: "Videl (DB Super)", o: "Super", s: "Future Saga Chapter 1" },
  { b: "Broly", r: "Broly (Restrained)", o: "Super", s: "Future Saga Chapter 1" },
  { b: "Vegeta", r: "Vegeta (Super Saiyan God) Ultra Supervillain", o: "Super", s: "Future Saga Chapter 1" },
  { b: "Goku Black", r: "Goku Black (Super Saiyan Rosé) Ultra Supervillain", o: "Super", s: "Future Saga Chapter 1" },
  { b: "Belmod", r: "God of Destruction Belmod", o: "Super", s: "Future Saga Chapter 2" },
  { b: "Jiren", r: "Jiren (Full Power) Ultra Supervillain", o: "Super", s: "Future Saga Chapter 2" },
  { b: "Goku", r: "Goku (Mini)", o: "Super", s: "Future Saga Chapter 2" },
  { b: "Goku", r: "SS4 Goku (DAIMA)", o: "Super", s: "DAIMA Pack" },
  { b: "Vegeta", r: "SS3 Vegeta (DAIMA)", o: "Super", s: "DAIMA Pack" },
  { b: "Broly", r: "Broly (DB Super)", o: "Super", s: "Future Saga Chapter 3" },
  { b: "Frieza", r: "Golden Frieza (Ultra Supervillain)", o: "Super", s: "Future Saga Chapter 3" },
  { b: "Supreme Kai of Time", r: "Supreme Kai of Time", o: "Xenoverse-original", s: "Free DLC" },
  { b: "Zamasu", r: "Fused Zamasu (Half-Corrupted)", o: "Super", s: "Raid Boss" },
  { b: "Demigra", r: "Demon God Demigra", o: "Xenoverse-original", s: "Raid Boss" },
  { b: "Mira", r: "Mira (Final Form)", o: "Xenoverse-original", s: "Raid Boss" },
];

const OUT = path.join(process.cwd(), "content", "characters");
fs.mkdirSync(OUT, { recursive: true });

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const q = (v) => JSON.stringify(v); // YAML-safe double-quoted scalar

const groups = new Map();
for (const e of ROSTER) {
  if (!groups.has(e.b)) groups.set(e.b, []);
  groups.get(e.b).push(e);
}

let count = 0;
for (const [base, entries] of groups) {
  const slug = slugify(base);
  const origins = [...new Set(entries.map((e) => e.o))];
  const packs = [...new Set(entries.map((e) => e.s))];
  const inBase = packs.includes("Base") || packs.includes("Preorder Bonus");
  const lines = [
    "---",
    `slug: ${q(slug)}`,
    `name: ${q(base)}`,
    `inBaseGame: ${inBase}`,
    `origins: [${origins.map(q).join(", ")}]`,
    `packs: [${packs.map(q).join(", ")}]`,
    "variations:",
  ];
  for (const e of entries) {
    lines.push(`  - rosterName: ${q(e.r)}`);
    lines.push(`    origin: ${q(e.o)}`);
    lines.push(`    source: ${q(e.s)}`);
  }
  lines.push(`asOfVersion: "1.25.x"`);
  lines.push(`lastVerified: "2026-06-08"`);
  lines.push(`confidence: community`);
  lines.push(`sources: ["https://dbxv2.fandom.com/wiki/Characters"]`);
  lines.push("generated: true");
  lines.push("---");
  const word = entries.length === 1 ? "form" : "distinct playable forms/slots";
  lines.push(`${base} has **${entries.length}** ${word} in the Xenoverse 2 roster.`);
  lines.push("");
  fs.writeFileSync(path.join(OUT, `${slug}.md`), lines.join("\n"), "utf8");
  count++;
}
console.log(`wrote ${count} character files from ${ROSTER.length} roster slots`);
