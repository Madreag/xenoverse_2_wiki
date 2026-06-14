# Strip pass 5: "the old listing(s)" template shapes across skills/items.
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content"

# Regex patterns applied to every file (ordered)
REGEXES = [
    # source-line tails: "; the old listing knew the shop but not the price or gate)"
    (re.compile(r"; the old listing knew the [^);]*\)"), ")"),
    (re.compile(r"; the old listing (?:had|said|flagged|called)[^);]*\)"), ")"),
    (re.compile(r"; the price the old listing flagged as undatamined\)"), ")"),
]

# Literal phrase substitutions applied to every file (ordered)
PHRASES = [
    ("a shop fallback the old listing missed", "a shop fallback many guides miss"),
    (', correcting the old listing’s "no shop price" claim', ""),
    (', correcting the old listing\'s "no shop price" claim', ""),
    ("the clause the old listing missed", "the often-missed clause"),
    ("the no-fly clause the old listing missed", "the often-missed no-fly clause"),
    ("The **clause the old listing missed**", "The **often-missed clause**"),
    (
        "two clauses the old listings never carried",
        "two clauses most guides never carry",
    ),
    ("the sleeper tech the old listings skipped", "the sleeper tech most guides skip"),
    ("The clause the old listings skipped is", "The clause most guides skip is"),
    (
        "the official clause the old listings missed",
        "an official clause most guides miss",
    ),
    ("never stocks it (correcting the old listing):", "never stocks it:"),
    (" (a correction to the old listing):", ":"),
]

# Bespoke exact substitutions
SUBS = [
    (
        "skills/holstein-shock.md",
        "(The old listing called it a guaranteed completion reward — the table says UF slot, 50%.)",
        "(Sometimes listed as a guaranteed completion reward — the table says UF slot, 50%.)",
    ),
    (
        "skills/lullaby-punch.md",
        "(The old listing could only cite community reports and the XV1 Shenron wish; the files settle it: hour-one shop stock.)",
        "(Community sources could only cite player reports and the XV1 Shenron wish; the files settle it: hour-one shop stock.)",
    ),
    (
        "skills/meditation.md",
        ' (The old listing\'s vague "[[tp-medal|TP Medal]] Shop / DLC" sourcing is now precise.)',
        "",
    ),
    (
        "skills/meteor-strike.md",
        "the old listing's \"[[saibaman|Saibaman]]'s\" was off by an apostrophe's worth of green men",
        "guides rendering it \"[[saibaman|Saibaman]]'s\" are off by an apostrophe's worth of green men",
    ),
    (
        "skills/minus-energy-power-ball.md",
        "per the game files's standing finding, wish rewards follow a **fixed sequence**, not the random pool the old listing assumed",
        "per the game files, wish rewards follow a **fixed sequence**, not a random pool",
    ),
    (
        "skills/one-handed-kamehameha.md",
        "**Correction:** the old listing attributed this to Future Gohan's mentor training — that lesson actually teaches",
        "**Attribution note:** this is often credited to Future Gohan's mentor training — that lesson actually teaches",
    ),
    (
        "skills/orin-combo.md",
        "(official how-text; the old listing said Lesson 1 — the files say his second quest)",
        "(official how-text)",
    ),
    (
        "skills/orin-combo.md",
        "(the old listing filed it under Lesson 1; the files say the second quest, a one-lesson correction)",
        "(often filed under Lesson 1; the files say the second quest)",
    ),
    (
        "skills/pearl-flash.md",
        " (The old listing knew the shop but not the gate or the price — now precise.)",
        "",
    ),
    (
        "skills/position-shift.md",
        '(The old listing\'s "reported after the [[buu|Kid Buu]] arc" community guess lands exactly there — now with a price.)',
        "(Community reports place it after the [[buu|Kid Buu]] arc — exactly right.)",
    ),
    (
        "skills/time-skip-back-breaker.md",
        "and the official clause the old listing's quote cut off: 'This attack cannot be blocked!'",
        "and the official clause community quotes cut off: 'This attack cannot be blocked!'",
    ),
    (
        "skills/time-skip-back-breaker.md",
        "note the second sentence: the old listing's quote stopped before it, leaving the unblockable clause undocumented.",
        "note the second sentence — community quotes often stop before it, leaving the unblockable clause undocumented.",
    ),
    (
        "skills/time-skip-molotov.md",
        'A correction for the archive: the old listing called this "a random Ultimate from the wish pool," but the wish sequence is **fixed**',
        'Guides often call this "a random Ultimate from the wish pool," but the wish sequence is **fixed**',
    ),
    (
        "skills/turn-retreat.md",
        ") — the price the old listing honestly flagged as unrecorded. **No PQ drops.**",
        "). **No PQ drops.**",
    ),
    (
        "skills/victory-cannon.md",
        " (the evasive aisle's recurring blind spot)",
        " (a price the evasive aisle's guides routinely miss)",
    ),
    (
        "skills/wild-hunt.md",
        "The old listing knew the counter but not the price or the rotation gate; both are now on record. **No PQ drops** — watch the rotation.",
        "**No PQ drops** — watch the rotation.",
    ),
    (
        "skills/x100-big-bang-kamehameha.md",
        "(official how-text: Parallel Quest 100; the old listing's 'The Ultimate Final Battle' title doesn't match the files)",
        "(official how-text: Parallel Quest 100; the 'The Ultimate Final Battle' title some guides carry doesn't match the files)",
    ),
    (
        "skills/x20-kaioken-kamehameha.md",
        "tying [[soul-punisher]] for the most expensive Zeni listing in the skill catalog — both prices the old listings never recorded.",
        "tying [[soul-punisher]] for the most expensive Zeni listing in the skill catalog.",
    ),
    (
        "skills/zigzag-express.md",
        "(a source correction: the old listing said Skill Shop — the files say the PQ, with **30 TP Medals** in rotations as the counter option)",
        "(community guides say Skill Shop — the files say the PQ, with **30 TP Medals** in rotations as the counter option)",
    ),
]

missing = []
changed = set()
for rel, old, new in SUBS:
    p = ROOT / rel
    text = p.read_text(encoding="utf-8")
    if old not in text:
        missing.append((rel, old[:60]))
        continue
    p.write_text(text.replace(old, new), encoding="utf-8")
    changed.add(rel)

hits = 0
for p in sorted(ROOT.rglob("*.md")):
    text = p.read_text(encoding="utf-8")
    orig = text
    for rx, repl in REGEXES:
        text, n = rx.subn(repl, text)
        hits += n
    for old, new in PHRASES:
        if old in text:
            hits += text.count(old)
            text = text.replace(old, new)
    if text != orig:
        p.write_text(text, encoding="utf-8")
        changed.add(str(p.relative_to(ROOT)))

print(f"files changed: {len(changed)}, generic hits: {hits}")
if missing:
    print("MISSING:")
    for rel, frag in missing:
        print(f"  {rel}: {frag}...")

# report what's left
left = []
for p in sorted(ROOT.rglob("*.md")):
    for i, line in enumerate(p.read_text(encoding="utf-8").splitlines(), 1):
        if "old listing" in line.lower():
            left.append(f"{p.relative_to(ROOT)}:{i}: {line.strip()[:200]}")
print(f"\nremaining 'old listing' lines: {len(left)}")
for l in left:
    print(" ", l)
