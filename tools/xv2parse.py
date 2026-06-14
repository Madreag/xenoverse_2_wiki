"""XV2 game-file parsers: MSG, IDB, CUS, QXD, CMS -> JSON reference tables.

Struct layouts from eterniti/eternity_common (DBXV2/*.h), current game version
(1.22+ IDB entries = 0x304 bytes, 1.25+ CUS skills = 0x5C bytes).
Run:  python tools/xv2parse.py
Outputs to data-mined/*.json
"""

from __future__ import annotations

import json
import struct
from pathlib import Path
from typing import Any

RAW = Path(__file__).resolve().parent.parent / "data-mined" / "raw" / "data"
OUT = Path(__file__).resolve().parent.parent / "data-mined"

# ---------------------------------------------------------------- MSG ------


def parse_msg(path: Path) -> list[dict[str, Any]]:
    """#MSG -> [{name, id, lines:[str]}]"""
    b = path.read_bytes()
    (
        sig,
        type_,
        uni_vals,
        num_entries,
        names_start,
        id_start,
        lines_start,
        num_strings,
        strings_start,
    ) = struct.unpack_from("<IHHIIIIII", b, 0)
    assert sig == 0x47534D23, f"bad MSG sig in {path.name}"
    uni_names = bool(type_ & 0x100)

    def read_str(rec_off: int, unicode: bool) -> str:
        off, num_chars, num_bytes, num_vars = struct.unpack_from("<IIII", b, rec_off)
        if num_bytes == 0:
            return ""
        raw = b[off : off + num_bytes]
        if unicode:
            return raw.decode("utf-16-le", errors="replace").rstrip("\x00")
        return raw.decode("utf-8", errors="replace").rstrip("\x00")

    entries = []
    for i in range(num_entries):
        name = read_str(names_start + i * 16, uni_names)
        (eid,) = struct.unpack_from("<I", b, id_start + i * 4)
        num_lines, top_line = struct.unpack_from("<II", b, lines_start + i * 8)
        # top_line is an ABSOLUTE byte offset to the first MSGStr record
        lines = [read_str(top_line + j * 16, bool(uni_vals)) for j in range(num_lines)]
        entries.append({"name": name, "id": eid, "lines": lines})
    return entries


# ---------------------------------------------------------------- IDB ------

IDB_RACES = [
    (1, "HUM"),
    (2, "HUF"),
    (4, "SYM"),
    (8, "SYF"),
    (0x10, "NMC"),
    (0x20, "FRI"),
    (0x40, "MAM"),
    (0x80, "MAF"),
]

EFFECT_FLOATS = [
    "hea",
    "ki",
    "ki_recovery",
    "stm",
    "stamina_recovery",
    "enemy_stamina_eraser",
    "old_unk_78",
    "ground_speed",
    "air_speed",
    "boosting_speed",
    "dash_speed",
    "atk",
    "basic_ki_attack",
    "str",
    "bla",
    "atk_damage",
    "ki_damage",
    "str_damage",
    "bla_damage",
]


def parse_idb_effect(b: bytes, off: int) -> dict[str, Any]:
    """IDBEffect122, 0xEC bytes, fields sequential."""
    p = off
    eff: dict[str, Any] = {}
    eff["type"], eff["activation_type"], eff["num_act_times"], eff["new_unk_0C"] = (
        struct.unpack_from("<iiii", b, p)
    )
    p += 16
    eff["timer"] = struct.unpack_from("<f", b, p)[0]
    p += 4
    eff["ability_values"] = list(struct.unpack_from("<6f", b, p))
    p += 24
    p += 4  # unk_28
    p += 8  # new_unk_48[2]
    eff["activation_chance"] = struct.unpack_from("<I", b, p)[0]
    p += 4
    eff["multipliers"] = list(struct.unpack_from("<6f", b, p))
    p += 24
    p += 24  # old_unk_48[6]
    vals = struct.unpack_from(f"<{len(EFFECT_FLOATS)}f", b, p)
    p += 4 * len(EFFECT_FLOATS)
    eff.update(dict(zip(EFFECT_FLOATS, vals)))
    return eff


def parse_idb(path: Path) -> list[dict[str, Any]]:
    b = path.read_bytes()
    sig, endian, unk6, num_entries, data_start = struct.unpack_from("<IHHII", b, 0)
    assert sig == 0x42444923, f"bad IDB sig in {path.name}"
    entry_size = (len(b) - data_start) // num_entries if num_entries else 0
    assert entry_size == 0x304, (
        f"{path.name}: entry size {entry_size:#x} != 0x304 (game updated format?)"
    )
    out = []
    for i in range(num_entries):
        p = data_start + i * entry_size
        (eid, stars, name_id, desc_id, how_id, new_unk_0A, type_, unk_0A) = (
            struct.unpack_from("<8H", b, p)
        )
        new_unk_0C = struct.unpack_from("<I", b, p + 0x10)[0]
        buy, sell, racelock, tp, stp, new_unk_2C, model = struct.unpack_from(
            "<7I", b, p + 0x18
        )
        effects = [parse_idb_effect(b, p + 0x40 + k * 0xEC) for k in range(3)]
        races = [n for bit, n in IDB_RACES if racelock & bit]
        out.append(
            {
                "id": eid,
                "stars": stars,
                "name_id": name_id,
                "desc_id": desc_id,
                "how_id": how_id,
                "type": type_,
                "buy": buy,
                "sell": sell,
                "racelock": racelock,
                "races": races,
                "tp": tp,
                "stp": stp,
                "model": model,
                "effects": effects,
            }
        )
    return out


# ---------------------------------------------------------------- CUS ------

CUS_TYPES = ["super", "ultimate", "evasive", "unk", "blast", "awaken"]


def parse_cus(path: Path) -> dict[str, Any]:
    b = path.read_bytes()
    (
        sig,
        endian,
        unk6,
        num_skillsets,
        skillset_off,
        n_sup,
        n_ult,
        n_eva,
        n_unk,
        n_bla,
        n_awa,
        o_sup,
        o_ult,
        o_eva,
        o_unk,
        o_bla,
        o_awa,
        unk40,
    ) = struct.unpack_from("<IHH14IQ", b, 0)
    assert sig == 0x53554323
    counts = [n_sup, n_ult, n_eva, n_unk, n_bla, n_awa]
    offsets = [o_sup, o_ult, o_eva, o_unk, o_bla, o_awa]
    entry_size = (o_ult - o_sup) // n_sup if n_sup else 0x5C
    assert entry_size == 0x5C, f"CUS entry size {entry_size:#x} != 0x5C"
    skills: dict[str, list[dict[str, Any]]] = {}
    for cat, cnt, off in zip(CUS_TYPES, counts, offsets):
        lst = []
        for i in range(cnt):
            p = off + i * entry_size
            name = b[p : p + 4].split(b"\x00")[0].decode("ascii", errors="replace")
            sid, sid2 = struct.unpack_from("<HH", b, p + 8)
            race_lock, stype = struct.unpack_from("<BB", b, p + 0xC)
            skill_type, pup_id, aura = struct.unpack_from("<3H", b, p + 0x36)
            model = struct.unpack_from("<H", b, p + 0x46)[0]
            lst.append(
                {
                    "code": name,
                    "id": sid,
                    "id2": sid2,
                    "race_lock": race_lock,
                    "type": stype,
                    "skill_type": skill_type,
                    "pup_id": pup_id,
                    "aura": aura,
                    "model": model,
                }
            )
        skills[cat] = lst
    return skills


# ---------------------------------------------------------------- QXD ------


def parse_qxd(path: Path) -> dict[str, Any]:
    b = path.read_bytes()
    (
        sig,
        endian,
        hdr_size,
        num_quests,
        quests_start,
        num_chars,
        chars_start,
        num_special,
        special_start,
        num_coll,
        coll_start,
        unk28,
        floats_off,
    ) = struct.unpack_from("<IHH10I", b, 0)
    quests = []
    QSZ = 0x124
    for i in range(num_quests):
        p = quests_start + i * QSZ
        name = b[p : p + 16].split(b"\x00")[0].decode("ascii", errors="replace")
        qid, episode, sub_type, num_players = struct.unpack_from("<4I", b, p + 0x10)
        unk28_, parent_quest = struct.unpack_from("<HH", b, p + 0x28)
        unlock_req = struct.unpack_from("<I", b, p + 0x40)[0]
        time_limit, difficulty = struct.unpack_from("<HH", b, p + 0x68)
        level = struct.unpack_from("<I", b, p + 0x6C)[0]
        (
            xp,
            ult_xp,
            fail_xp,
            zeni,
            ult_zeni,
            fail_zeni,
            tp_once,
            tp_,
            tp_special,
            resistance,
        ) = struct.unpack_from("<10I", b, p + 0x80)
        n_item, o_item, n_skill, o_skill, n_char, o_char = struct.unpack_from(
            "<6I", b, p + 0xA8
        )
        flags = struct.unpack_from("<I", b, p + 0x104)[0]
        update_req, dlc_req = struct.unpack_from("<II", b, p + 0x108)

        n_msg, o_msg = struct.unpack_from("<II", b, p + 0x20)
        msg_keys = []
        for j in range(n_msg):
            s = b[o_msg + j * 16 : o_msg + j * 16 + 16].split(b"\x00")[0]
            if s:
                msg_keys.append(s.decode("ascii", errors="replace"))

        items = []
        for j in range(n_item):
            ip = o_item + j * 0x20
            t, iid, cond, unk0c, fl, unk14 = struct.unpack_from("<6I", b, ip)
            chance = struct.unpack_from("<f", b, ip + 0x18)[0]
            items.append(
                {"type": t, "id": iid, "condition": cond, "flags": fl, "chance": chance}
            )
        sk = []
        for j in range(n_skill):
            sp = o_skill + j * 0x14
            t, id2, cond, unk0c = struct.unpack_from("<4I", b, sp)
            chance = struct.unpack_from("<f", b, sp + 0x10)[0]
            sk.append({"type": t, "id2": id2, "condition": cond, "chance": chance})
        chars = []
        for j in range(n_char):
            cp = o_char + j * 8
            cms = b[cp : cp + 4].split(b"\x00")[0].decode("ascii", errors="replace")
            costume = struct.unpack_from("<H", b, cp + 4)[0]
            chars.append({"cms": cms, "costume": costume})

        quests.append(
            {
                "name": name,
                "id": qid,
                "msg_keys": msg_keys,
                "episode": episode,
                "sub_type": sub_type,
                "num_players": num_players,
                "parent_quest": parent_quest,
                "unlock_requirement": unlock_req,
                "time_limit": time_limit,
                "difficulty": difficulty,
                "level": level,
                "xp": xp,
                "ult_xp": ult_xp,
                "zeni": zeni,
                "ult_zeni": ult_zeni,
                "tp_once": tp_once,
                "tp": tp_,
                "tp_special": tp_special,
                "item_rewards": items,
                "skill_rewards": sk,
                "char_rewards": chars,
                "flags": flags,
                "update_requirement": update_req,
                "dlc_requirement": dlc_req,
            }
        )

    collections: dict[int, list[dict[str, Any]]] = {}
    for i in range(num_coll):
        cp = coll_start + i * 0xC
        cid, item_type, item_id = struct.unpack_from("<3H", b, cp)
        collections.setdefault(cid, []).append({"type": item_type, "id": item_id})
    return {"quests": quests, "collections": collections}


# ---------------------------------------------------------------- CMS ------


def parse_cms(path: Path) -> list[dict[str, Any]]:
    b = path.read_bytes()
    sig, endian, unk6, num_entries, data_start = struct.unpack_from("<IHHII", b, 0)
    assert sig == 0x534D4323, f"bad CMS sig {sig:#x}"
    out = []
    for i in range(num_entries):
        p = data_start + i * 0x54
        (cid,) = struct.unpack_from("<I", b, p)
        code = b[p + 4 : p + 8].split(b"\x00")[0].decode("ascii", errors="replace")
        out.append({"id": cid, "code": code})
    return out


# ---------------------------------------------------------------- main -----


def main() -> None:
    OUT.mkdir(exist_ok=True)

    # 1. all msg files
    msg_dir = RAW / "msg"
    msgs: dict[str, list[dict[str, Any]]] = {}
    for f in sorted(msg_dir.glob("*.msg")):
        try:
            msgs[f.stem] = parse_msg(f)
        except Exception as e:  # noqa: BLE001
            print(f"MSG FAIL {f.name}: {e}")
    (OUT / "msg.json").write_text(
        json.dumps(msgs, ensure_ascii=False, indent=0), encoding="utf-8"
    )
    print(f"msg.json: {len(msgs)} files, {sum(len(v) for v in msgs.values())} entries")

    # 2. all idb files
    idbs: dict[str, list[dict[str, Any]]] = {}
    for f in sorted((RAW / "system" / "item").glob("*.idb")):
        try:
            idbs[f.stem] = parse_idb(f)
        except Exception as e:  # noqa: BLE001
            print(f"IDB FAIL {f.name}: {e}")
    (OUT / "idb.json").write_text(
        json.dumps(idbs, ensure_ascii=False, indent=0), encoding="utf-8"
    )
    print("idb.json: " + ", ".join(f"{k}={len(v)}" for k, v in idbs.items()))

    # 3. cus
    cus = parse_cus(RAW / "system" / "custom_skill.cus")
    (OUT / "cus.json").write_text(
        json.dumps(cus, ensure_ascii=False, indent=0), encoding="utf-8"
    )
    print("cus.json: " + ", ".join(f"{k}={len(v)}" for k, v in cus.items()))

    # 4. qxd (all quest types)
    qxds: dict[str, dict[str, Any]] = {}
    for f in sorted((RAW / "quest").rglob("*.qxd")):
        try:
            qxds[f.stem.replace("_data", "").upper()] = parse_qxd(f)
        except Exception as e:  # noqa: BLE001
            print(f"QXD FAIL {f.name}: {e}")
    (OUT / "qxd.json").write_text(
        json.dumps(qxds, ensure_ascii=False, indent=0), encoding="utf-8"
    )
    print(
        "qxd.json: "
        + ", ".join(
            f"{k}={len(v['quests'])}q/{len(v['collections'])}c" for k, v in qxds.items()
        )
    )

    # 5. cms
    cms = parse_cms(RAW / "system" / "char_model_spec.cms")
    (OUT / "cms.json").write_text(
        json.dumps(cms, ensure_ascii=False, indent=0), encoding="utf-8"
    )
    print(f"cms.json: {len(cms)} characters")


if __name__ == "__main__":
    main()
