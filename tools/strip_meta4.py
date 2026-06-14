# Strip pass 4: second-tier process narration found by the broader sweep.
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content"

SUBS = [
    (
        "characters/jeice.md",
        """one genuine corrections-ledger entry: **[[crusher-volcano|Crusher Volcano]]**, long mis-attributed to [[characters/cooler|Cooler]] by the old skill page, is **Jeice's** (the datamined skill tables caught it straight from the code prefix, JES0)""",
        """one genuine attribution catch: **[[crusher-volcano|Crusher Volcano]]**, long mis-attributed to [[characters/cooler|Cooler]] in community guides, is **Jeice's** (the datamined skill tables settle it via the code prefix, JES0)""",
    ),
    (
        "characters/nappa.md",
        """([[nappa]] mentor page; [[giant-storm|Giant Storm]] is the DUAL, not a lesson — the old listing blurred them)""",
        """([[nappa]] mentor page; [[giant-storm|Giant Storm]] is the DUAL, not a lesson — the two are often blurred)""",
    ),
    (
        "dlc/super-pack-1.md",
        """Correction for the record: this page once credited the pack with [[champa|Champa]] and [[vados|Vados]] — those deities arrive in [[super-pack-2]]; Pack 1's gods were strictly the hired help.""",
        """[[champa|Champa]] and [[vados|Vados]] are often credited to this pack — those deities arrive in [[super-pack-2]]; Pack 1's gods were strictly the hired help.""",
    ),
    (
        "dlc/super-pack-4.md",
        """(wig & tail guaranteed at [[pq-110|PQ 110]] per the game filesed card; the suit itself shops elsewhere — an equipment-pass correction)""",
        """(wig & tail guaranteed at [[pq-110|PQ 110]] per the quest card; the suit itself shops elsewhere)""",
    ),
    (
        "equipment/gohan-teen-t-shirt.md",
        """(The [[beast|Beast]] Gohan tee old guides mention exists only as an unused name string in the files; it was never made obtainable, and its page has been removed.)""",
        """(The [[beast|Beast]] Gohan tee old guides mention exists only as an unused name string in the files — it was never made obtainable.)""",
    ),
    (
        "skills/evil-explosion-ultimate.md",
        """*(Correction worth flagging: the community wiki has long filed this as cast-exclusive to Piccolo (Power Awakening). The game files give the Ultimate a player-facing mentor how-text — the data signature of an obtainable skill, suggesting a later patch quietly added it to Piccolo's lesson rewards. We report the files; the wiki's label appears stale.)*""",
        """*(The community wiki has long filed this as cast-exclusive to Piccolo (Power Awakening), but the game files give the Ultimate a player-facing mentor how-text — the data signature of an obtainable skill, suggesting a later patch quietly added it to Piccolo's lesson rewards.)*""",
    ),
]

# Generic phrase repairs across all collections
PHRASES = [
    (", correcting the old listing;", ";"),
    (", correcting the old listing)", ")"),
    (" (a correction to the old listing)", ""),
    (", correcting the old listing:", ":"),
    ("*(Correction: older wiki tables list", "*(Older community tables list"),
    ("*(Correction: older tables list", "*(Older community tables list"),
]

missing = []
changed = set()
for rel, old, new in SUBS:
    p = ROOT / rel
    text = p.read_text(encoding="utf-8")
    if old not in text:
        missing.append((rel, old[:70]))
        continue
    p.write_text(text.replace(old, new), encoding="utf-8")
    changed.add(rel)

phrase_hits = 0
for p in sorted(ROOT.rglob("*.md")):
    text = p.read_text(encoding="utf-8")
    orig = text
    for old, new in PHRASES:
        if old in text:
            phrase_hits += text.count(old)
            text = text.replace(old, new)
    if text != orig:
        p.write_text(text, encoding="utf-8")
        changed.add(str(p.relative_to(ROOT)))

print(f"files changed: {len(changed)}, phrase hits: {phrase_hits}")
if missing:
    print("MISSING TARGETS:")
    for rel, frag in missing:
        print(f"  {rel}: {frag}...")
