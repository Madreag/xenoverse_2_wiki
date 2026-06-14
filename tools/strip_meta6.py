# Strip pass 6: final "old listing(s)" shapes.
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content"

# Literal phrase substitutions applied to every file (ordered)
PHRASES = [
    (
        "The old listing knew the counter but not the rotation gate or the price; both are now on the record. ",
        "",
    ),
    (
        "The old listing knew the counter but not the price or the rotation gate; both are now on record. ",
        "",
    ),
    (
        "The old listing knew the counter but not the price or rotation gate; both are now on record. ",
        "",
    ),
    (
        "The old listing knew the shop but not the price or rotation gate; both are now on record. ",
        "",
    ),
    ("; the old listing knew the shop but not the price or gate; ", "; "),
    (
        ' — correcting the old listing\'s "no shop price" claim, and notably',
        ", notably",
    ),
    (' — correcting the old listing\'s "no shop price" claim', ""),
    (', correcting the old listing\'s "PQ drop — no shop price" claim', ""),
    (
        ' — correcting the old listing\'s "PQ drop, no shop price" claim, the third evasive in a row whose medal listing went unrecorded',
        "",
    ),
    ("A correction for the archive: the old listing credited", "Guides often credit"),
    (
        "A correction for the archive: the old listing filed it under",
        "Guides often file it under",
    ),
    (" — the old listing had no price or gate)", ")"),
    (
        "; the old listing's 'PQ4' was the wrong number — that title belongs to PQ 2)",
        ")",
    ),
    ("(the old 'no shop price' claim was wrong)", "(a price most guides miss)"),
    (
        "the old 'Future Gohan mentor training' claim doesn't match the files",
        "the 'Future Gohan mentor training' claim in guides doesn't match the files",
    ),
    (
        "the old 'Tokipedia completion' claim is wrong",
        "the 'Tokipedia completion' claim in guides is wrong",
    ),
    (
        "a pay-on-connect overdrive the old listings never documented",
        "a pay-on-connect overdrive most guides never documented",
    ),
    (
        "the second official sentence, which the old listings never carried:",
        "the second official sentence, which most guides never carry:",
    ),
    ("plus the clause old listings dropped:", "plus the often-dropped clause:"),
    ("The clause the old listings dropped:", "The often-dropped clause:"),
    (
        "plus the option old listings dropped entirely:",
        "plus the often-dropped option:",
    ),
    (
        "with the official fine print the old listings skipped:",
        "with the official fine print most guides skip:",
    ),
    (
        "The final clause is the one the old listings missed and the one that matters most:",
        "The final clause is the one that matters most:",
    ),
    (
        "and the official second sentence — missed by the old listings — completes the design:",
        "and the official second sentence completes the design:",
    ),
]

SUBS = [
    (
        "skills/pendulum-bullet.md",
        "(a clause the old listing missed: the size scaling is what makes late bounces collect, the swelling projectile devouring dodge margins)",
        "(the size scaling is what makes late bounces collect, the swelling projectile devouring dodge margins)",
    ),
    (
        "skills/perfect-kamehameha.md",
        "not target-side unblockability as the old listing assumed.",
        "not target-side unblockability.",
    ),
    (
        "skills/power-pole-combo.md",
        '**Correction:** the old listing called the Power Pole skills "[[tp-medal|TP Medal]] exclusives" — the files put both on the Zeni counter',
        '**Note:** the Power Pole skills are often called "[[tp-medal|TP Medal]] exclusives" — the files put both on the Zeni counter',
    ),
    (
        "skills/present-for-you.md",
        "(the old listing said Lesson 1; the files say his second quest)",
        "(often filed under Lesson 1; the files say his second quest)",
    ),
    (
        "skills/raid-blast.md",
        "(the official title runs without the exclamation the old listing added)",
        "(the official title runs without an exclamation mark)",
    ),
    (
        "skills/remote-serious-bomb.md",
        '**Correction:** the old listing credited "80% Tokipedia completion" — the files say Extra Story',
        '**Note:** "80% Tokipedia completion" circulates in guides — the files say Extra Story',
    ),
    (
        "skills/saiyan-spirit.md",
        'the old listing\'s "available to all CaC races" is contradicted by the data',
        'the "available to all CaC races" claim in guides is contradicted by the data',
    ),
    (
        "skills/scissors-paper-rock.md",
        "(the old listing's \"guaranteed reward\" claim doesn't survive the datamine — it's a roll like the rest)",
        "(the \"guaranteed reward\" claim in guides doesn't survive the datamine — it's a roll like the rest)",
    ),
    (
        "skills/senko-ki-blast.md",
        "That's a correction worth flagging: the old listing (and some community pages) filed this under Future Gohan's mentor training, but the game files put it on the shop shelf",
        "A flag worth keeping: some community pages file this under Future Gohan's mentor training, but the game files put it on the shop shelf",
    ),
    (
        "skills/shining-friday.md",
        "**Mentor-exclusive**: the old listing claimed a parallel PQ drop, but the reward tables come back empty across every card",
        "**Mentor-exclusive**: claims of a parallel PQ drop come back empty across every reward table",
    ),
    (
        "skills/shockwave.md",
        "The old listing's \"after [[a-desperate-future|A Desperate Future]]\" gate doesn't match the files",
        'The "after [[a-desperate-future|A Desperate Future]]" gate some guides cite doesn\'t match the files',
    ),
    (
        "skills/side-bridge.md",
        "old listings cite the title as 'Official Timeline'",
        "community listings cite the title as 'Official Timeline'",
    ),
    (
        "skills/sign-of-awakening.md",
        "the question mark is official — old listings drop it",
        "the question mark is official — community listings drop it",
    ),
    (
        "skills/sledgehammer.md",
        'the old listing\'s vague "shop / drops" resolves to shop, full stop.',
        'the vague "shop / drops" sourcing in guides resolves to shop, full stop.',
    ),
    (
        "skills/smile-charge.md",
        "(the old listing's 'fly toward' undersold it)",
        "(community phrasing 'fly toward' undersells it)",
    ),
    (
        "skills/special-beam-cannon-beast.md",
        "(official how-text: Parallel Quest 162 — resolving the old listing's 'PQ162-163, sources vary' uncertainty)",
        "(official how-text: Parallel Quest 162)",
    ),
    (
        "skills/special-beam-cannon-beast.md",
        "That settles the old listing's flagged uncertainty (\"PQ162-163, sources vary\") — it's 162, full stop.",
        "Sources long varied between PQ 162 and 163 — the files say 162, full stop.",
    ),
    (
        "skills/spinning-blade.md",
        "Also **25 TP Medals** in rotations — the price the old listing flagged as undatamined.",
        "Also **25 TP Medals** in rotations.",
    ),
    (
        "skills/spirit-slash.md",
        'Two corrections for the archive: the old listing filed this under "PQ4," but that title belongs to **PQ 2** ([[pq-4|PQ 4]] is "Prepare for the Attack of Saiyans!"), and its "no shop price" claim misses the **25 [[tp-medal|TP Medal]]** rotation listing.',
        'A numbering note: guides commonly file this under "PQ4," but that title belongs to **PQ 2** ([[pq-4|PQ 4]] is "Prepare for the Attack of Saiyans!"); the **25 [[tp-medal|TP Medal]]** rotation listing also goes widely unrecorded.',
    ),
    (
        "skills/strike-of-revelation.md",
        '**Mentor-exclusive**: the old listing\'s "also a PQ drop — defeat Whis" claim comes back empty across every reward table',
        '**Mentor-exclusive**: the "also a PQ drop — defeat Whis" claim in guides comes back empty across every reward table',
    ),
    (
        "skills/super-vanishing-ball.md",
        "Two corrections for the archive: the old listing filed it under the Zeni Skill Shop, and attributed it to *[[characters/cell|Cell]]*",
        "Two notes: guides commonly file it under the Zeni Skill Shop, and attribute it to *[[characters/cell|Cell]]*",
    ),
    (
        "skills/supreme-fury.md",
        "the old listing's 'Hero Patrol 24/7' title was reversed — the files say '24/7 Time Patrol'",
        "community listings reverse the title as 'Hero Patrol 24/7' — the files say '24/7 Time Patrol'",
    ),
    (
        "skills/tail-slicer.md",
        "The official text, rescuing this page wholesale:",
        "The official text, complete:",
    ),
    (
        "skills/tail-slicer.md",
        "The old listing described a different move entirely (a sideways-hopping homing disc); the files disagree on every clause.",
        "Community guides describe a different move entirely (a sideways-hopping homing disc); the files disagree on every clause.",
    ),
    (
        "skills/tail-slicer.md",
        "(The old listing's behavioral claims — homing, bonus damage on launched targets — came packaged with the wrong description",
        "(The community's behavioral claims — homing, bonus damage on launched targets — came packaged with the wrong description",
    ),
    (
        "skills/time-control.md",
        "duration scales with charge (official clause the old listing missed): tap for a beat",
        "duration scales with charge: tap for a beat",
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
    for old, new in PHRASES:
        if old in text:
            hits += text.count(old)
            text = text.replace(old, new)
    if text != orig:
        p.write_text(text, encoding="utf-8")
        changed.add(str(p.relative_to(ROOT)))

print(f"files changed: {len(changed)}, phrase hits: {hits}")
if missing:
    print("MISSING:")
    for rel, frag in missing:
        print(f"  {rel}: {frag}...")

left = []
for p in sorted(ROOT.rglob("*.md")):
    t = p.read_text(encoding="utf-8")
    for i, line in enumerate(t.splitlines(), 1):
        low = line.lower()
        if "old listing" in low or "old page" in low or "the old '" in low:
            left.append(f"{p.relative_to(ROOT)}:{i}")
print(f"remaining: {len(left)}")
for l in left:
    print(" ", l)
