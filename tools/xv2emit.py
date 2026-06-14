"""Join parsed XV2 data (msg/idb/cus/qxd/cms) into wiki-ready reference tables.

Run after xv2parse.py:  python tools/xv2emit.py
Outputs data-mined/ref/*.json
"""

from __future__ import annotations

import html
import json
from pathlib import Path
from typing import Any

DM = Path(__file__).resolve().parent.parent / "data-mined"
REF = DM / "ref"

msg = json.loads((DM / "msg.json").read_text(encoding="utf-8"))
idb = json.loads((DM / "idb.json").read_text(encoding="utf-8"))
cus = json.loads((DM / "cus.json").read_text(encoding="utf-8"))
qxd = json.loads((DM / "qxd.json").read_text(encoding="utf-8"))
cms = json.loads((DM / "cms.json").read_text(encoding="utf-8"))


def clean(s: str) -> str:
    return html.unescape(s).replace("\r", "")


def msg_by_id(fname: str) -> dict[int, str]:
    if fname not in msg:
        return {}
    return {e["id"]: clean("\n".join(e["lines"])) for e in msg[fname]}


def msg_by_name(fname: str) -> dict[str, str]:
    if fname not in msg:
        return {}
    return {e["name"]: clean("\n".join(e["lines"])) for e in msg[fname]}


# ------------------------------------------------------------ equipment ----

COSTUME_NAME = msg_by_id("proper_noun_costume_name_en")
COSTUME_INFO = msg_by_id("proper_noun_costume_info_en")
COSTUME_HOW = msg_by_id("proper_noun_costume_how_en")
ACC_NAME = msg_by_id("proper_noun_accessory_name_en")
ACC_INFO = msg_by_id("proper_noun_accessory_info_en")
ACC_HOW = msg_by_id("proper_noun_accessory_how_en")

STAT_KEYS = ["hea", "ki", "stm", "atk", "basic_ki_attack", "str", "bla"]


def equip_entry(e: dict[str, Any], names, infos, hows) -> dict[str, Any]:
    eff = e["effects"][0]
    pts = {k: round(eff[k] * 200) for k in STAT_KEYS}
    extras = {}
    for k in (
        "ki_recovery",
        "stamina_recovery",
        "ground_speed",
        "air_speed",
        "boosting_speed",
        "dash_speed",
        "atk_damage",
        "ki_damage",
        "str_damage",
        "bla_damage",
    ):
        if abs(eff[k]) > 1e-9:
            extras[k] = round(eff[k], 6)
    return {
        "id": e["id"],
        "name": names.get(e["name_id"], f"<name {e['name_id']}>"),
        "info": infos.get(e["desc_id"], ""),
        "how": hows.get(e["how_id"], ""),
        "stars": e["stars"],
        "buy": e["buy"],
        "sell": e["sell"],
        "tp": e["tp"],
        "stp": e["stp"],
        "races": e["races"],
        "stats": pts,
        "extra_effects": extras,
    }


equipment = {}
for slot, cat in [
    ("top", "costume_top_item"),
    ("bottom", "costume_bottom_item"),
    ("gloves", "costume_gloves_item"),
    ("shoes", "costume_shoes_item"),
]:
    equipment[slot] = [
        equip_entry(e, COSTUME_NAME, COSTUME_INFO, COSTUME_HOW) for e in idb[cat]
    ]
equipment["accessory"] = [
    equip_entry(e, ACC_NAME, ACC_INFO, ACC_HOW) for e in idb["accessory_item"]
]

# ------------------------------------------------------------ super souls --

TAL_NAME = msg_by_id("proper_noun_talisman_name_en")
TAL_INFO = msg_by_id("proper_noun_talisman_info_en")
TAL_HOW = msg_by_id("proper_noun_talisman_how_en")

supersouls = []
for e in idb["talisman_item"]:
    supersouls.append(
        {
            "id": e["id"],
            "name": TAL_NAME.get(e["name_id"], f"<name {e['name_id']}>"),
            "info": TAL_INFO.get(e["desc_id"], ""),
            "how": TAL_HOW.get(e["how_id"], ""),
            "stars": e["stars"],
            "buy": e["buy"],
            "sell": e["sell"],
            "tp": e["tp"],
            "stp": e["stp"],
        }
    )

# ------------------------------------------------------------ items --------

ITEM_MSGS = {
    "battle_item": ("proper_noun_battle_name_en", "proper_noun_battle_info_en", None),
    "material_item": (
        "proper_noun_material_name_en",
        "proper_noun_material_info_en",
        None,
    ),
    "extra_item": ("proper_noun_extra_name_en", "proper_noun_extra_info_en", None),
    "pet_item": (
        "proper_noun_float_pet_name_en",
        "proper_noun_float_pet_info_en",
        None,
    ),
    "gallery_item": (
        "proper_noun_gallery_illust_name_en",
        "proper_noun_gallery_illust_info_en",
        None,
    ),
    "xv_badge_item": (
        "proper_noun_xv_badge_name_en",
        "proper_noun_xv_badge_info_en",
        None,
    ),
    "xv_emotion_item": (
        "proper_noun_xv_emotion_name_en",
        "proper_noun_xv_emotion_info_en",
        None,
    ),
}

items = {}
for cat, (nf, inf, hf) in ITEM_MSGS.items():
    names, infos, hows = msg_by_id(nf), msg_by_id(inf), msg_by_id(hf) if hf else {}
    rows = []
    for e in idb[cat]:
        rows.append(
            {
                "id": e["id"],
                "name": names.get(e["name_id"], f"<name {e['name_id']}>"),
                "info": infos.get(e["desc_id"], ""),
                "how": hows.get(e["how_id"], ""),
                "stars": e["stars"],
                "buy": e["buy"],
                "sell": e["sell"],
                "tp": e["tp"],
                "stp": e["stp"],
            }
        )
    items[cat.replace("_item", "")] = rows

# ------------------------------------------------------------ skills -------

SKILL_MSG = {
    "super": (
        "proper_noun_skill_spa_name_en",
        "proper_noun_skill_spa_info_en",
        "proper_noun_skill_spa_how_en",
        "spe_skill_{:04d}",
    ),
    "ultimate": (
        "proper_noun_skill_ult_name_en",
        "proper_noun_skill_ult_info_en",
        "proper_noun_skill_ult_how_en",
        "ult_{:04d}",
    ),
    "evasive": (
        "proper_noun_skill_esc_name_en",
        "proper_noun_skill_esc_info_en",
        "proper_noun_skill_esc_how_en",
        "avoid_skill_{:04d}",
    ),
    "awaken": (
        "proper_noun_skill_met_name_en",
        "proper_noun_skill_met_info_en",
        "proper_noun_skill_met_how_en",
        "met_skill_{:04d}",
    ),
}

# skill_item.idb: per-type shop entries; type field -> cus category
SKILL_ITEM_TYPE = {0: "super", 1: "ultimate", 2: "evasive", 3: "blast", 5: "awaken"}
shop_by_skill: dict[tuple[str, int], dict[str, Any]] = {}
si_types = set()
for e in idb["skill_item"]:
    si_types.add(e["type"])
    cat = SKILL_ITEM_TYPE.get(e["type"])
    if cat:
        shop_by_skill[(cat, e["id"])] = {
            "buy": e["buy"],
            "sell": e["sell"],
            "tp": e["tp"],
            "stp": e["stp"],
            "stars": e["stars"],
            "races": e["races"],
        }
print("skill_item types seen:", sorted(si_types))

CUS_RACES = [
    (1, "HUM"),
    (0x20, "HUF"),
    (2, "SYM"),
    (0x40, "SYF"),
    (4, "NMC"),
    (8, "FRI"),
    (0x10, "MAM"),
    (0x80, "MAF"),
]

skills = {}
for cat, lst in cus.items():
    if cat in ("unk",):
        continue
    nf, inf, hf, keypat = SKILL_MSG.get(cat, (None, None, None, None))
    names = msg_by_name(nf) if nf else {}
    infos = msg_by_name(inf) if inf else {}
    hows = msg_by_name(hf) if hf else {}
    rows = []
    for s in lst:
        id2 = s["id2"]
        key_n = keypat.format(id2) if keypat else None
        nm = names.get(key_n, "") if key_n else ""
        # info/how files key by the same pattern
        info_txt = infos.get(key_n, "") if key_n else ""
        how_txt = hows.get(key_n, "") if key_n else ""
        shop = shop_by_skill.get((cat, id2), {})
        races = (
            [n for bit, n in CUS_RACES if s["race_lock"] & bit]
            if s["race_lock"] not in (0, 0xFF)
            else ["ALL"]
        )
        rows.append(
            {
                "code": s["code"],
                "id": s["id"],
                "id2": id2,
                "name": nm,
                "info": info_txt,
                "how": how_txt,
                "races": races,
                "shop": shop,
            }
        )
    skills[cat] = rows

# ------------------------------------------------------------ quests -------

TITLE_FILES = {
    "TMQ": "qe_title_en",
    "TPQ": "qs_title_en",
    "BAQ": "qb_title_en",
    "HLQ": "qh_title_en",
    "OSQ": "qo_title_en",
    "TCQ": "qt_title_en",
    "LEQ": "ql_title_en",
    "RBQ": "qr_title_en",
    "RBD": "qrd_title_en",
    "RBS": "qrs_title_en",
    "CHQ": "qch_title_en",
    "EVT": "qet_title_en",
    "CBF": "qf_title_en",
    "GBB": "gbb_title_en",
    "TNB": "tnb_title_en",
    "TFB": "tfb_title_en",
    "TTQ": "ttq_title_en",
    "PRB": "prb_title_en",
    "PRD": "prd_title_en",
}

ITEM_TYPE_CAT = {
    0: "costume_top_item",
    1: "costume_bottom_item",
    2: "costume_gloves_item",
    3: "costume_shoes_item",
    4: "accessory_item",
    5: "talisman_item",
    6: "material_item",
    7: "extra_item",
    8: "battle_item",
    17: "gallery_item",
}
ITEM_NAME_MSGS = {
    "costume_top_item": COSTUME_NAME,
    "costume_bottom_item": COSTUME_NAME,
    "costume_gloves_item": COSTUME_NAME,
    "costume_shoes_item": COSTUME_NAME,
    "accessory_item": ACC_NAME,
    "talisman_item": TAL_NAME,
    "material_item": msg_by_id("proper_noun_material_name_en"),
    "extra_item": msg_by_id("proper_noun_extra_name_en"),
    "battle_item": msg_by_id("proper_noun_battle_name_en"),
    "gallery_item": msg_by_id("proper_noun_gallery_illust_name_en"),
}
IDB_BY_CAT_ID = {cat: {e["id"]: e for e in lst} for cat, lst in idb.items()}

QXD_SKILL_TYPES = ["super", "ultimate", "evasive", "blast", "awaken"]
SKILL_NAME_LOOKUP: dict[tuple[str, int], str] = {}
for cat, rows in skills.items():
    for r in rows:
        SKILL_NAME_LOOKUP[(cat, r["id2"])] = r["name"] or r["code"]

CHAR_NAME = msg_by_name("proper_noun_character_name_en")


def item_name(t: int, iid: int) -> str:
    cat = ITEM_TYPE_CAT.get(t)
    if not cat:
        return f"<type{t}:{iid}>"
    e = IDB_BY_CAT_ID[cat].get(iid)
    if not e:
        return f"<{cat}:{iid}>"
    label = ITEM_NAME_MSGS[cat].get(e["name_id"], f"<{cat}:{iid}>")
    slot = {
        "costume_top_item": " (Upper Body)",
        "costume_bottom_item": " (Lower Body)",
        "costume_gloves_item": " (Hands)",
        "costume_shoes_item": " (Feet)",
    }.get(cat, "")
    return label + slot


def resolve_rewards(qtype: str, q: dict[str, Any], collections) -> list[dict[str, Any]]:
    out = []
    for r in q["item_rewards"]:
        base = {"condition": r["condition"], "chance": r["chance"], "flags": r["flags"]}
        if r["type"] == 10:  # collection roll
            pool = collections.get(str(r["id"])) or collections.get(r["id"]) or []
            out.append(
                {
                    **base,
                    "collection": r["id"],
                    "pool": [item_name(p["type"], p["id"]) for p in pool],
                }
            )
        elif r["type"] in (100, 101, 102):
            kind = {100: "HC object", 101: "HC skill", 102: "HC figure"}[r["type"]]
            out.append({**base, "item": f"<{kind} {r['id']}>"})
        else:
            out.append({**base, "item": item_name(r["type"], r["id"])})
    return out


quests = {}
for qtype, data in qxd.items():
    titles = msg_by_name(TITLE_FILES.get(qtype, "")) if qtype in TITLE_FILES else {}
    rows = []
    for q in data["quests"]:
        title = outline = success = failure = ""
        for k in q.get("msg_keys", []):
            v = titles.get(k, "")
            if k.endswith("_Title"):
                title = v
            elif k.endswith("_Outline"):
                outline = v
            elif k.endswith("_Success"):
                success = v
            elif k.endswith("_Failure"):
                failure = v
        sk_rewards = [
            {
                "skill": SKILL_NAME_LOOKUP.get(
                    (QXD_SKILL_TYPES[r["type"]], r["id2"]), f"<{r['type']}:{r['id2']}>"
                ),
                "condition": r["condition"],
                "chance": r["chance"],
            }
            for r in q["skill_rewards"]
            if r["type"] < len(QXD_SKILL_TYPES)
        ]
        chars = [
            {
                "char": CHAR_NAME.get(
                    f"chara_{c['cms']}_{c['costume']:03d}",
                    CHAR_NAME.get(f"chara_{c['cms']}_000", c["cms"]),
                )
            }
            for c in q["char_rewards"]
        ]
        rows.append(
            {
                "internal": q["name"],
                "qxd_id": q["id"],
                "title": title,
                "outline": outline,
                "success": success,
                "failure": failure,
                "episode": q["episode"],
                "parent_quest": q["parent_quest"],
                "unlock_requirement": q["unlock_requirement"],
                "update_requirement": q["update_requirement"],
                "dlc_requirement": q["dlc_requirement"],
                "difficulty": q["difficulty"],
                "level": q["level"],
                "time_limit": q["time_limit"],
                "xp": q["xp"],
                "ult_xp": q["ult_xp"],
                "zeni": q["zeni"],
                "ult_zeni": q["ult_zeni"],
                "tp_once": q["tp_once"],
                "tp": q["tp"],
                "item_rewards": resolve_rewards(qtype, q, data["collections"]),
                "skill_rewards": sk_rewards,
                "char_unlocks": chars,
            }
        )
    quests[qtype] = rows

# ------------------------------------------------------------ characters ---

characters = []
for c in cms:
    variants = {
        k: v for k, v in CHAR_NAME.items() if k.startswith(f"chara_{c['code']}_")
    }
    characters.append(
        {
            "cms_id": c["id"],
            "code": c["code"],
            "names": {k.split("_")[-1]: v for k, v in variants.items()},
        }
    )

# ------------------------------------------------------------ HC figures ---

figures = [
    {"name": clean("\n".join(e["lines"])), "key": e["name"], "id": e["id"]}
    for e in msg.get("ttl_menu_figure_en", [])
]

# ------------------------------------------------------------ write --------

REF.mkdir(exist_ok=True)
for fname, obj in [
    ("equipment.json", equipment),
    ("supersouls.json", supersouls),
    ("items.json", items),
    ("skills.json", skills),
    ("quests.json", quests),
    ("characters.json", characters),
    ("figures.json", figures),
]:
    (REF / fname).write_text(
        json.dumps(obj, ensure_ascii=False, indent=1), encoding="utf-8"
    )
    print(f"wrote ref/{fname}")

print("\nQuest counts:", {k: len(v) for k, v in quests.items()})
