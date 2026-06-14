import json
from pathlib import Path

REF = Path("C:/vaults/xenoverse_2/data-mined/ref")
sk = json.loads((REF / "skills.json").read_text(encoding="utf-8"))

# equipped raw values from Erol's preset
targets = {
    "super": [3, 593, 390, 204],
    "ultimate": [5151, 5800],
    "evasive": [10090],
    "awaken": [25004],
}

for cat, lst in sk.items():
    id2s = sorted(s["id2"] for s in lst)
    ids = sorted(s["id"] for s in lst)
    print(f"\n== {cat}: {len(lst)} entries ==")
    print(f"   id2 range {id2s[0]}..{id2s[-1]}   id range {ids[0]}..{ids[-1]}")

# Resolve each target by trying value, value-base across id and id2
BASE = {"super": 0, "ultimate": 5000, "evasive": 10000, "blast": 20000, "awaken": 25000}
by_id2 = {cat: {s["id2"]: s["name"] for s in lst} for cat, lst in sk.items()}
by_id = {cat: {s["id"]: s["name"] for s in lst} for cat, lst in sk.items()}

print("\n== resolving equipped values ==")
for cat, vals in targets.items():
    base = BASE[cat]
    for v in vals:
        cand = v - base
        hit_id2 = by_id2[cat].get(cand) or by_id2[cat].get(v)
        hit_id = by_id[cat].get(cand) or by_id[cat].get(v)
        print(
            f"  {cat} raw={v} (cand id2={cand}): by_id2={hit_id2!r}  by_id={hit_id!r}"
        )
