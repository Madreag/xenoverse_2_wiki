"""Parse CaC (Create-a-Character) data from a decrypted DBXV2 save.

Field offsets from LazyBone152/XV2-Tools (Xv2CoreLib/SAV). This decrypted blob
has a 0x80-byte key-header prepended (two #SAV markers), so every editor offset
is shifted by +0x80 here. Base verified empirically: the slot-0 name lands at
CAC+68 exactly.
"""

from __future__ import annotations

import struct
import sys
from pathlib import Path

SHIFT = 0x80  # our decrypted layout prepends the 0x80 key-header
CAC0 = 0x1E830 + SHIFT  # slot-0 base in this file = 0x1E8B0
CAC_SIZE = 50888  # 0xC6C8

RACES = [
    "Earthling (Male)",
    "Earthling (Female)",
    "Saiyan (Male)",
    "Saiyan (Female)",
    "Namekian",
    "Frieza Race",
    "Majin (Male)",
    "Majin (Female)",
]
# In-game attribute display order
ATTRS = ["Health", "Ki", "Stamina", "Basic Atk", "Strike Sup.", "Ki Blast Sup."]


def u32(b: bytes, off: int) -> int:
    return struct.unpack_from("<I", b, off)[0]


def i32(b: bytes, off: int) -> int:
    return struct.unpack_from("<i", b, off)[0]


def cstr(b: bytes, off: int, maxlen: int = 64) -> str:
    raw = b[off : off + maxlen]
    end = raw.find(b"\x00")
    return raw[: end if end >= 0 else maxlen].decode("latin1", "replace")


def main() -> int:
    b = Path(sys.argv[1]).read_bytes()

    zeni = u32(b, SHIFT + 0x2C)
    tp = u32(b, SHIFT + 0x30)
    print("=== Wallet (save-level) ===")
    print(f"  Zeni:      {zeni:,}")
    print(f"  TP Medals: {tp:,}")

    print("\n=== Characters ===")
    for slot in range(8):
        base = CAC0 + slot * CAC_SIZE
        if base + 256 > len(b):
            break
        name = cstr(b, base + 68)
        race = i32(b, base + 20)
        level = i32(b, base + 172)
        exp = i32(b, base + 176)
        unspent = i32(b, base + 180)
        attrs = [i32(b, base + 184 + 4 * k) for k in range(6)]
        empty = not name and level <= 0 and exp <= 0
        tag = "  (empty)" if empty else ""
        race_name = RACES[race] if 0 <= race < len(RACES) else f"?{race}"
        print(f"\nSlot {slot} @ 0x{base:06X}{tag}")
        if empty:
            continue
        print(f"  Name:   {name!r}")
        print(f"  Race:   {race_name}  (enum {race})")
        print(f"  Level:  {level}    EXP: {exp:,}    Unspent pts: {unspent}")
        print("  Attributes (invested points):")
        for label, val in zip(ATTRS, attrs):
            print(f"    {label:<14} {val}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
