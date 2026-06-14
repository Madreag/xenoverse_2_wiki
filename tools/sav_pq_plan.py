"""Cross-reference Erol's PQ unlock state with pq_cards rewards to build a plan."""

from __future__ import annotations

import json
import struct
from pathlib import Path

REF = Path("C:/vaults/xenoverse_2/data-mined/ref")
SHIFT = 0x80
QUESTS_TMQ = 100912

pqmap = json.loads((REF / "pq_map.json").read_text(encoding="utf-8"))
INV = {v: int(k) for k, v in pqmap.items()}
cards = json.loads((REF / "pq_cards.json").read_text(encoding="utf-8"))

b = Path("C:/vaults/xenoverse_2/tools/_save.dec").read_bytes()
i32 = lambda o: struct.unpack_from("<i", b, o)[0]

# status per display PQ
status = {}
o = QUESTS_TMQ + SHIFT
for _ in range(192):
    if i32(o) == -1:
        break
    qid, state, _, wc = i32(o + 4), i32(o + 8), i32(o + 12), i32(o + 16)
    disp = INV.get(qid)
    if disp:
        uf = bool(wc & 2)
        status[disp] = (
            "UF"
            if uf
            else ("CLR" if state >= 2 else ("OPEN" if state == 1 else "lock"))
        )
    o += 24


def named_rewards(card):
    """Return targeted (non-bulk-pool) rewards as (when, chance, what)."""
    out = []
    for r in card.get("rewards", []):
        what = r["what"]
        pool = what.startswith("POOL:")
        interesting = (
            (not pool)
            or ("Capsule Z" in what)
            or ("Demon Realm" in what)
            or ("Crystal" in what and "Energy" not in what)
        )
        if interesting:
            label = (
                what if not pool else "POOL:" + what.split("|")[0][5:].strip() + " …"
            )
            out.append((r.get("when", "?"), r.get("chance", 0), label[:60]))
    return out


def show(title, disps):
    print(f"\n===== {title} =====")
    for d in disps:
        c = cards.get(str(d))
        if not c:
            continue
        st = status.get(d, "lock")
        nr = named_rewards(c)
        skills = [x for x in nr if x[0] != "normal" or "POOL" not in x[2]]
        print(f"PQ {d} [{st}] ★{c.get('stars', '?')} — {c['title']}")
        for when, chance, what in nr[:6]:
            print(f"      {when:<9}{chance:>5}%  {what}")


# Available now (state OPEN), low/mid difficulty
avail = sorted(d for d, s in status.items() if s == "OPEN")
print("AVAILABLE (open) PQs:", avail)
print("CLEARED no-UF:", sorted(d for d, s in status.items() if s == "CLR"))
print("UF done:", sorted(d for d, s in status.items() if s == "UF"))

show("His most-grinded / cleared", [6, 61, 122])
show(
    "Guide target PQs — status & drops",
    [30, 47, 50, 53, 58, 85, 113, 114, 122, 162, 165],
)
show(
    "Available & ≤5★ (level-appropriate now)",
    [d for d in avail if cards.get(str(d), {}).get("stars", 9) <= 5],
)
