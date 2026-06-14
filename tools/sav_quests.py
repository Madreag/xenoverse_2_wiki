"""Read Erol's Parallel Quest (TMQ) progress: cleared state + Ultimate Finish."""

from __future__ import annotations

import json
import struct
from pathlib import Path

REF = Path("C:/vaults/xenoverse_2/data-mined/ref")
SHIFT = 0x80
QUESTS_TMQ = 100912
TMQ_MAX = 192

pqmap = json.loads((REF / "pq_map.json").read_text(encoding="utf-8"))
# invert: internal qxd id -> display PQ number
INV = {v: int(k) for k, v in pqmap.items()}

b = Path("C:/vaults/xenoverse_2/tools/_save.dec").read_bytes()
i32 = lambda o: struct.unpack_from("<i", b, o)[0]

base = QUESTS_TMQ + SHIFT
rows = []
o = base
for _ in range(TMQ_MAX):
    if i32(o) == -1:
        break
    qtype, qid, state, rank, wincond, score = (i32(o + k) for k in range(0, 24, 4))
    disp = INV.get(qid, f"?{qid}")
    rows.append((disp, state, rank, wincond, score))
    o += 24

print(f"TMQ records present: {len(rows)}")
# State legend probe: show distinct states/winconds
states = {}
winconds = {}
for disp, state, rank, wc, sc in rows:
    states[state] = states.get(state, 0) + 1
    winconds[wc] = winconds.get(wc, 0) + 1
print("state distribution:", dict(sorted(states.items())))
print("wincondition distribution:", dict(sorted(winconds.items())))


# Sort by display number where numeric
def keyf(r):
    return r[0] if isinstance(r[0], int) else 9999


print("\n  PQ#  state rank  win  score")
for disp, state, rank, wc, sc in sorted(rows, key=keyf):
    uf = "UF" if (wc & 2) else "  "
    cleared = "CLEAR" if state >= 2 else "open "
    print(f"  {str(disp):>4}  {state:>4} {rank:>4} {wc:>4} {uf} {cleared}  score={sc}")
