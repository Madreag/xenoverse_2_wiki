import json
import struct
from pathlib import Path

REF = Path("C:/vaults/xenoverse_2/data-mined/ref")
sk = json.loads((REF / "skills.json").read_text(encoding="utf-8"))
SUP = {s["id2"]: s["name"] for s in sk["super"]}
b = Path("C:/vaults/xenoverse_2/tools/_save.dec").read_bytes()
SHIFT = 0x80
base = 46128 + SHIFT  # SKILLS_SUPER

# Dump first 24 records raw
print("first 24 super-skill records (8 bytes each):")
o = base
for i in range(24):
    rec = b[o : o + 8]
    b0, b1 = rec[0], rec[1]
    id2 = struct.unpack_from("<H", rec, 2)[0]
    typ = struct.unpack_from("<H", rec, 4)[0]
    b6 = struct.unpack_from("<H", rec, 6)[0]
    nm = SUP.get(id2, "?")
    print(f"  [{i:3}] b0={b0} b1={b1} id2={id2:>4} type={typ} b6={b6:>5}  {nm}")
    o += 8

# Count distribution of byte0 over all valid entries
for bytecol in (0, 1):
    counts = {}
    o = base
    for _ in range(1024):
        rec = b[o : o + 8]
        if struct.unpack_from("<i", rec, 0)[0] != -1 and rec[4] != 255:
            counts[rec[bytecol]] = counts.get(rec[bytecol], 0) + 1
        o += 8
    print(f"byte{bytecol} value distribution over valid super entries: {counts}")

# Hypothesis test: owned = byte0 != 0. List those names.
o = base
owned = []
for _ in range(1024):
    rec = b[o : o + 8]
    if struct.unpack_from("<i", rec, 0)[0] != -1 and rec[4] != 255 and rec[0] != 0:
        id2 = struct.unpack_from("<H", rec, 2)[0]
        owned.append(SUP.get(id2, f"?{id2}"))
    o += 8
print(f"\nbyte0!=0 supers ({len(owned)}):")
print("  " + ", ".join(sorted(owned, key=str.lower)))
