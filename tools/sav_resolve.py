"""Full, name-resolved CaC readout: joins save IDs to data-mined/ref tables."""

from __future__ import annotations

import json
import struct
import sys
from pathlib import Path

REF = Path("C:/vaults/xenoverse_2/data-mined/ref")
SHIFT = 0x80
CAC, CAC_SIZE = 124976, 50888
CAC_PRESET, PLAYDATA = 125184, 126276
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

sk = json.loads((REF / "skills.json").read_text(encoding="utf-8"))
eq = json.loads((REF / "equipment.json").read_text(encoding="utf-8"))
souls = json.loads((REF / "supersouls.json").read_text(encoding="utf-8"))
chars = json.loads((REF / "characters.json").read_text(encoding="utf-8"))

# Equipped skill value == skills.json "id" (category-encoded). Build global id->obj.
SK_BY_ID = {}
for cat, lst in sk.items():
    for s in lst:
        SK_BY_ID[s["id"]] = (cat, s)
EQ = {slot: {o["id"]: o for o in lst} for slot, lst in eq.items()}
SOUL = {s["id"]: s for s in souls}
CHAR = {c["cms_id"]: c for c in chars}

b = Path(sys.argv[1]).read_bytes()
u32 = lambda o: struct.unpack_from("<I", b, o)[0]
i32 = lambda o: struct.unpack_from("<i", b, o)[0]
u16 = lambda o: struct.unpack_from("<H", b, o)[0]
NONE = (0xFFFFFFFF, 0xFFFF)


def cstr(o, n=64):
    raw = b[o : o + n]
    e = raw.find(b"\x00")
    return raw[: e if e >= 0 else n].decode("latin1", "replace")


def skill(v):
    if v in NONE:
        return "—"
    hit = SK_BY_ID.get(v)
    return f"{hit[1]['name']}  ({hit[0]})" if hit else f"?unknown id {v}"


def gearpiece(slot, v):
    if v in NONE:
        return "—", None
    o = EQ[slot].get(v)
    if not o:
        return f"?{slot} id {v}", None
    return o["name"], o.get("stats")


print("=" * 56)
print(f"  Zeni {u32(SHIFT + 44):,}    TP Medals {u32(SHIFT + 48):,}")
print("=" * 56)

base = CAC + SHIFT  # slot 0
print(f"\n{cstr(base + 68)} — {RACES[i32(base + 20)]}")
print(
    f"Level {i32(base + 172)}   EXP {i32(base + 176):,}   Unspent points {i32(base + 180)}"
)
stats = [i32(base + 184 + 4 * k) for k in range(6)]
print("Invested attributes:")
for lab, v in zip(STAT_LABELS, stats):
    bar = "#" * (v // 5)
    print(f"   {lab:<14}{v:>4}  {bar}")
print(f"   {'TOTAL':<14}{sum(stats):>4}")

p = CAC_PRESET + SHIFT
print("\nEquipped gear:")
total = {
    "hea": 0,
    "ki": 0,
    "stm": 0,
    "atk": 0,
    "basic_ki_attack": 0,
    "str": 0,
    "bla": 0,
}
for slot, off in [
    ("top", 0),
    ("bottom", 4),
    ("gloves", 8),
    ("shoes", 12),
    ("accessory", 16),
]:
    name, st = gearpiece(slot, u32(p + off))
    extra = ""
    if st:
        for k in total:
            total[k] += st.get(k, 0)
        extra = "  " + " ".join(
            f"{k}{st[k]:+d}"
            for k in ["hea", "ki", "stm", "atk", "str", "bla"]
            if st.get(k)
        )
    print(f"   {slot.capitalize():<10}{name}{extra}")
qq = u32(p + 24)
print(f"   {'QQ Bang':<10}{'— NONE EQUIPPED' if qq in NONE else qq}")
print(
    "   Gear stat total: "
    + ", ".join(
        f"{k.upper()} {v:+d}"
        for k, v in [
            ("hea", total["hea"]),
            ("ki", total["ki"]),
            ("stm", total["stm"]),
            ("atk", total["atk"]),
            ("str", total["str"]),
            ("bla", total["bla"]),
        ]
    )
)

ss = u32(p + 20)
soul = SOUL.get(ss)
print(f"\nSuper Soul: {soul['name'] if soul else ss}")
if soul:
    print("   " + soul["info"].replace("\n", " / "))

print("\nSkills:")
print(
    f"   Supers:    {skill(u32(p + 60))} | {skill(u32(p + 64))} | {skill(u32(p + 68))} | {skill(u32(p + 72))}"
)
print(f"   Ultimates: {skill(u32(p + 76))} | {skill(u32(p + 80))}")
print(f"   Evasive:   {skill(u32(p + 84))}")
print(f"   Awoken:    {skill(u32(p + 92))}")

d = PLAYDATA + SHIFT
mentor_id = b[d]
mc = CHAR.get(mentor_id)
mentor_name = mc["names"].get("000", mc["code"]) if mc else f"id {mentor_id}"
tl = b[d + 1]
print("\nProgress:")
print(f"   Current mentor:        {mentor_name} (cms {mentor_id})")
print(f"   Training rank:         {TRAINING[tl] if tl < 6 else tl} (xp {u16(d + 2)})")
print(f"   Expert missions clear: {u16(d + 74)} / 20")
print(f"   Wishes made (Shenron): {u16(d + 112)}")
print(f"   Food given to Buu:     {u16(d + 114)}")
print(f"   Highest combo / dmg:   {u16(d + 106)} / {u16(d + 108):,}")
print("   Time-rift story progress:")
for lab, off in [
    ("Capsule Corp", 128),
    ("Hercule's House", 129),
    ("Guru's House", 130),
    ("Majin Buu's House", 131),
    ("Frieza's Spaceship", 132),
]:
    print(f"      {lab:<20}{b[d + off]}")
