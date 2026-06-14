"""List owned inventories (souls, QQ bangs, learned skills) from a decrypted save.

Inventories are global (shared across all CaC slots). 8-byte records.
Offsets from XV2-Tools; add SHIFT for this blob.
"""

from __future__ import annotations

import json
import struct
import sys
from pathlib import Path

REF = Path("C:/vaults/xenoverse_2/data-mined/ref")
SHIFT = 0x80
INV_SUPERSOUL = 25616
INV_QQBANGS = 42000
SKILLS = {
    "super": 46128,
    "ultimate": 54320,
    "evasive": 62512,
    "blast": 78896,
    "awaken": 87088,
}

sk = json.loads((REF / "skills.json").read_text(encoding="utf-8"))
souls = json.loads((REF / "supersouls.json").read_text(encoding="utf-8"))
SOUL = {s["id"]: s["name"] for s in souls}
# skill region stores category-encoded id at +2 -> map by id
SK2 = {cat: {s["id"]: s["name"] for s in lst} for cat, lst in sk.items()}

b = Path(sys.argv[1]).read_bytes()
i32 = lambda o: struct.unpack_from("<i", b, o)[0]
u16 = lambda o: struct.unpack_from("<H", b, o)[0]


def owned_items(base, maxn):
    out = []
    o = base + SHIFT
    for _ in range(maxn):
        if i32(o) != -1 and b[o + 4] != 255:
            out.append((i32(o), b[o + 5]))  # (id, qty)
        o += 8
    return out


def owned_skills(base, cat, maxn=1024):
    out = []
    o = base + SHIFT
    for _ in range(maxn):
        if i32(o) != -1 and b[o + 4] != 255 and b[o] != 0:  # b[o]=owned flag
            out.append(u16(o + 2))  # id2
        o += 8
    return out


print("== SUPER SOULS OWNED ==")
ss = owned_items(INV_SUPERSOUL, 512)
print(f"  {len(ss)} owned")
for sid, qty in ss:
    nm = SOUL.get(sid, f"?id {sid}")
    print(f"   {sid:>4}  {nm}{'  x' + str(qty) if qty > 1 else ''}")

print("\n== QQ BANGS OWNED ==")
qq = owned_items(INV_QQBANGS, 512)
print(f"  {len(qq)} owned")
for raw, qty in qq[:30]:
    print(f"   raw={raw}  qty={qty}")

for cat, off in SKILLS.items():
    got = owned_skills(off, cat)
    print(f"\n== {cat.upper()} SKILLS OWNED ({len(got)}) ==")
    names = sorted((SK2[cat].get(i2, f"?id2 {i2}") for i2 in got), key=str.lower)
    print("   " + ", ".join(names))
