"""Full CaC readout from a decrypted DBXV2 save (V30).

Offsets from LazyBone152/XV2-Tools Xv2CoreLib/SAV/SAV_File.cs. This blob has the
0x80 key-header prepended, so add SHIFT to every editor offset.
"""

from __future__ import annotations

import struct
import sys
from pathlib import Path

SHIFT = 0x80
CAC = 124976  # slot-0 base (editor coords)
CAC_SIZE = 50888
CAC_PRESET = 125184  # CAC + 208
MENTOR_PROGRESS = 125956  # CAC + 980
PLAYDATA = 126276  # CAC + 1300

RACES = [
    "Earthling (M)",
    "Earthling (F)",
    "Saiyan (M)",
    "Saiyan (F)",
    "Namekian",
    "Frieza Race",
    "Majin (M)",
    "Majin (F)",
]
STAT_LABELS = ["Health", "Ki", "Basic Atk", "Strike Sup.", "Ki Blast Sup.", "Stamina"]
TRAINING = ["Beginner", "Intermediate", "Advanced", "Kai", "God", "Super"]


def u32(b, o):
    return struct.unpack_from("<I", b, o)[0]


def i32(b, o):
    return struct.unpack_from("<i", b, o)[0]


def u16(b, o):
    return struct.unpack_from("<H", b, o)[0]


def u8(b, o):
    return b[o]


def cstr(b, o, n=64):
    raw = b[o : o + n]
    e = raw.find(b"\x00")
    return raw[: e if e >= 0 else n].decode("latin1", "replace")


def sid(v):
    """Equipped skill/gear id: 0xFFFFFFFF / -1 means empty."""
    return None if v in (0xFFFFFFFF, 0xFFFF, -1) else v


def main() -> int:
    b = Path(sys.argv[1]).read_bytes()
    print(f"Zeni {u32(b, SHIFT + 44):,}   TP Medals {u32(b, SHIFT + 48):,}\n")

    for slot in range(8):
        base = CAC + CAC_SIZE * slot + SHIFT
        name = cstr(b, base + 68)
        level = i32(b, base + 172)
        if not name and level <= 1:
            continue  # empty slot
        race = i32(b, base + 20)
        exp = i32(b, base + 176)
        unspent = i32(b, base + 180)
        stats = [i32(b, base + 184 + 4 * k) for k in range(6)]

        print(f"========== SLOT {slot}: {name} ==========")
        print(
            f"Race: {RACES[race] if 0 <= race < 8 else race}   "
            f"Level {level}   EXP {exp:,}   Unspent pts {unspent}"
        )
        print("Invested attributes:")
        for lab, v in zip(STAT_LABELS, stats):
            print(f"   {lab:<14}{v}")
        print(f"   {'TOTAL invested':<14}{sum(stats)}")

        # Equipped "Main" preset (index 0)
        p = CAC_PRESET + CAC_SIZE * slot + SHIFT
        print("\nEquipped (Main preset) — raw IDs:")
        gear = {
            "Top": sid(u32(b, p + 0)),
            "Bottom": sid(u32(b, p + 4)),
            "Gloves": sid(u32(b, p + 8)),
            "Shoes": sid(u32(b, p + 12)),
            "Accessory": sid(u32(b, p + 16)),
            "SuperSoul": sid(u32(b, p + 20)),
            "QQBang(raw)": u32(b, p + 24),
        }
        for k, v in gear.items():
            print(f"   {k:<14}{v}")
        skills = {
            "Super1": sid(u32(b, p + 60)),
            "Super2": sid(u32(b, p + 64)),
            "Super3": sid(u32(b, p + 68)),
            "Super4": sid(u32(b, p + 72)),
            "Ultimate1": sid(u32(b, p + 76)),
            "Ultimate2": sid(u32(b, p + 80)),
            "Evasive": sid(u32(b, p + 84)),
            "Blast": sid(u32(b, p + 88)),
            "Awoken": sid(u32(b, p + 92)),
        }
        for k, v in skills.items():
            print(f"   {k:<14}{v}")

        # PlayData
        d = PLAYDATA + CAC_SIZE * slot + SHIFT
        tl = u8(b, d + 1)
        print("\nProgress (PlayData):")
        print(f"   Current mentor id     {u8(b, d + 0)}")
        print(
            f"   Training level        {TRAINING[tl] if tl < 6 else tl}  (xp {u16(b, d + 2)})"
        )
        print(f"   Expert missions clr   {u16(b, d + 74)}")
        print(f"   Expert enemies KO     {u16(b, d + 104)}")
        print(f"   Highest combo         {u16(b, d + 106)}")
        print(f"   Highest damage        {u16(b, d + 108)}")
        print(f"   Wishes made           {u16(b, d + 112)}")
        print(f"   Food given to Buu      {u16(b, d + 114)}")
        print(f"   Dragon balls defended {u16(b, d + 116)}")
        print("   Time-rift progress (0=not started, higher=further):")
        print(f"      Capsule Corp        {u8(b, d + 128)}")
        print(f"      Hercule's House     {u8(b, d + 129)}")
        print(f"      Guru's House        {u8(b, d + 130)}")
        print(f"      Majin Buu's House   {u8(b, d + 131)}")
        print(f"      Frieza's Spaceship  {u8(b, d + 132)}")
        print()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
