import json
import struct
from pathlib import Path

REF = Path("C:/vaults/xenoverse_2/data-mined/ref")
items = json.loads((REF / "items.json").read_text(encoding="utf-8"))
print("items.json type:", type(items).__name__)
# Build id->name map defensively
NAME = {}
if isinstance(items, dict):
    print("top keys:", list(items.keys())[:10])
    for k, v in items.items():
        if isinstance(v, list):
            for o in v:
                if isinstance(o, dict) and "id" in o and "name" in o:
                    NAME[(k, o["id"])] = o["name"]
elif isinstance(items, list):
    for o in items:
        if isinstance(o, dict) and "id" in o and "name" in o:
            NAME[o["id"]] = o["name"]

b = Path("C:/vaults/xenoverse_2/tools/_save.dec").read_bytes()
i32 = lambda o: struct.unpack_from("<i", b, o)[0]
SHIFT = 0x80


def dump(label, base, maxn=512):
    print(f"\n== {label} (offset {base}) ==")
    o = base + SHIFT
    n = 0
    for _ in range(maxn):
        if i32(o) != -1 and b[o + 4] != 255:
            iid, qty = i32(o), b[o + 5]
            print(f"   id {iid:>4}  x{qty}")
            n += 1
        o += 8
    if n == 0:
        print("   (empty)")


dump("MIX ITEMS (29712)", 29712)
dump("IMPORTANT ITEMS (33808)", 33808)
