"""Generate missing accessories, mascots, costume sets, and items from the
datamined reference tables — skipping anything the vault already covers.

Run: python tools/gen_items_equipment.py
"""

from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REF = ROOT / "data-mined" / "ref"
CONTENT = ROOT / "content"

TODAY = "2026-06-10"
SRC = "DBXV2 game files (data1.cpk item/msg data, 2026-06-06 Steam depot)"
VERSION = "final update (June 2026)"

equipment = json.loads((REF / "equipment.json").read_text(encoding="utf-8"))
items_ref = json.loads((REF / "items.json").read_text(encoding="utf-8"))


def slugify(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return s or "untitled"


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "", s.lower())


def y(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)


def existing_names(folder: str) -> set[str]:
    out = set()
    for f in (CONTENT / folder).glob("*.md"):
        m = re.search(r'^name: "(.*)"$', f.read_text(encoding="utf-8"), re.M)
        if m:
            out.add(norm(m.group(1).replace('\\"', '"')))
        out.add(norm(f.stem))
    return out


def existing_slugs(folder: str) -> set[str]:
    return {f.stem for f in (CONTENT / folder).glob("*.md")}


RACE_LABEL = {
    "HUM": "Male Earthling",
    "HUF": "Female Earthling",
    "SYM": "Male Saiyan",
    "SYF": "Female Saiyan",
    "NMC": "Namekian",
    "FRI": "Frieza Race",
    "MAM": "Male Majin",
    "MAF": "Female Majin",
}


def race_str(races: list[str]) -> str | None:
    if not races or len(races) == 8:
        return None
    return ", ".join(RACE_LABEL.get(r, r) for r in races) + " only"


def price_line(e: dict) -> str:
    bits = []
    if e["buy"]:
        bits.append(f"buy {e['buy']:,} Zeni")
    if e["sell"]:
        bits.append(f"sell {e['sell']:,} Zeni")
    if e["tp"] and e["tp"] > 1:
        bits.append(f"{e['tp']} TP Medals when stocked in the TP Medal Shop")
    return "; ".join(bits)


STAT_MAP = {
    "hea": "health",
    "ki": "ki",
    "stm": "stamina",
    "atk": "basic",
    "str": "strike",
    "bla": "blast",
}


def stats_yaml(st: dict) -> str | None:
    vals = {STAT_MAP[k]: v for k, v in st.items() if k in STAT_MAP}
    if not any(vals.values()):
        return None
    inner = ", ".join(f"{k}: {v}" for k, v in vals.items())
    return "{ " + inner + " }"


def extra_fx_lines(e: dict) -> list[str]:
    out = []
    if e["stats"].get("basic_ki_attack"):
        out.append(
            f"Basic ki blast modifier: {e['stats']['basic_ki_attack']:+d} points"
        )
    for k, v in e.get("extra_effects", {}).items():
        label = k.replace("_", " ")
        out.append(f"{label}: {v:+g} (multiplier)")
    return out


def write_md(path: Path, fm_lines: list[str], body: str) -> None:
    fm_lines += [
        f"asOfVersion: {y(VERSION)}",
        f"lastVerified: {y(TODAY)}",
        "confidence: datamined",
        f"sources: [{y(SRC)}]",
    ]
    path.write_text(
        "---\n" + "\n".join(fm_lines) + "\n---\n" + body.strip() + "\n",
        encoding="utf-8",
    )


# ------------------------------------------------ accessories + mascots ----

eq_names = existing_names("equipment")
eq_slugs = existing_slugs("equipment")
n_acc = 0
for e in equipment["accessory"]:
    if norm(e["name"]) in eq_names:
        continue
    slug = slugify(e["name"])
    if slug in eq_slugs:
        slug = slug + "-accessory"
    eq_slugs.add(slug)
    body = []
    body.append(f"**{e['name']}** is an accessory ({e['stars']}★ rarity).")
    if e["info"]:
        body.append(f"**Official description:** {e['info']}")
    if e["how"]:
        body.append(f"**{e['how']}**")
    pl = price_line(e)
    if pl:
        body.append(f"**Prices:** {pl}.")
    fx = extra_fx_lines(e)
    if fx:
        body.append(
            "**Hidden stat effects (datamined):**\n" + "\n".join(f"- {x}" for x in fx)
        )
    sy = stats_yaml(e["stats"])
    if not sy and not fx:
        body.append(
            "Accessories in XV2 are purely cosmetic unless noted — this one has **no stat effects** (datamined: all six gear stats are 0)."
        )
    rs = race_str(e["races"])
    fm = [
        f"slug: {y(slug)}",
        f"name: {y(e['name'])}",
        'slot: "accessory"',
    ]
    if sy:
        fm.append(f"stats: {sy}")
    if rs:
        fm.append(f"race: {y(rs)}")
    src_txt = e["how"].replace("Where to Get: ", "") if e["how"] else ""
    if e["buy"]:
        src_txt = (
            src_txt + "; " if src_txt else ""
        ) + f"Accessory Shop {e['buy']:,} Zeni"
    if src_txt:
        fm.append(f"source: {y(src_txt)}")
    first_info = e["info"].split("\n")[0] if e["info"] else e["name"] + " accessory."
    summary = first_info + (f" Source: {src_txt}." if src_txt else "")
    fm.append(f"summary: {y(summary)}")
    write_md(CONTENT / "equipment" / f"{slug}.md", fm, "\n\n".join(body))
    n_acc += 1
print(f"new accessories: {n_acc}")

# mascots (pets)
n_pet = 0
for e in items_ref["pet"]:
    if norm(e["name"]) in eq_names:
        continue
    slug = slugify(e["name"])
    if slug in eq_slugs:
        slug = slug + "-mascot"
    eq_slugs.add(slug)
    body = [
        f"**{e['name']}** is a Mascot — a cosmetic companion that floats beside your character (no stat effects)."
    ]
    if e["info"]:
        body.append(f"**Official description:** {e['info']}")
    if e["how"]:
        body.append(f"**{e['how']}**")
    pl = price_line(e)
    if pl:
        body.append(f"**Prices:** {pl}.")
    src_txt = e["how"].replace("Where to Get: ", "") if e["how"] else ""
    if e["buy"]:
        src_txt = (src_txt + "; " if src_txt else "") + f"{e['buy']:,} Zeni"
    if e["tp"] and e["tp"] > 1:
        src_txt = (
            src_txt + "; " if src_txt else ""
        ) + f"{e['tp']} TP Medals (TP Medal Shop)"
    fm = [
        f"slug: {y(slug)}",
        f"name: {y(e['name'])}",
        'slot: "mascot"',
    ]
    if src_txt:
        fm.append(f"source: {y(src_txt)}")
    fm.append(
        f"summary: {y('Cosmetic floating mascot. ' + (e['info'].split(chr(10))[0] if e['info'] else ''))}"
    )
    write_md(CONTENT / "equipment" / f"{slug}.md", fm, "\n\n".join(body))
    n_pet += 1
print(f"new mascots: {n_pet}")

# ------------------------------------------------ costume sets -------------

# group per-piece costume entries by NAME into sets
sets: dict[str, dict[str, dict]] = {}
for slot in ("top", "bottom", "gloves", "shoes"):
    for e in equipment[slot]:
        sets.setdefault(e["name"], {})[slot] = e

SLOT_LABEL = {
    "top": "Upper Body",
    "bottom": "Lower Body",
    "gloves": "Hands",
    "shoes": "Feet",
}
n_set = 0
for name, pieces in sets.items():
    if norm(name) in eq_names or not name or name.startswith("<"):
        continue
    slug = slugify(name)
    if slug in eq_slugs:
        slug = slug + "-set"
    eq_slugs.add(slug)
    any_e = next(iter(pieces.values()))
    body = [
        f"**{name}** — clothing set covering: {', '.join(SLOT_LABEL[s] for s in pieces)}."
    ]
    if any_e["info"]:
        body.append(f"**Official description:** {any_e['info']}")
    if any_e["how"]:
        body.append(f"**{any_e['how']}**")
    rows = [
        "| Piece | HP | Ki | Sta | Basic | Strike | Blast |",
        "|---|---|---|---|---|---|---|",
    ]
    tot = dict.fromkeys(STAT_MAP.values(), 0)
    for s, e in pieces.items():
        st = {STAT_MAP[k]: v for k, v in e["stats"].items() if k in STAT_MAP}
        for k, v in st.items():
            tot[k] += v
        rows.append(
            f"| {SLOT_LABEL[s]} | {st['health']:+d} | {st['ki']:+d} | {st['stamina']:+d} | {st['basic']:+d} | {st['strike']:+d} | {st['blast']:+d} |"
        )
    rows.append(
        f"| **Set total** | {tot['health']:+d} | {tot['ki']:+d} | {tot['stamina']:+d} | {tot['basic']:+d} | {tot['strike']:+d} | {tot['blast']:+d} |"
    )
    body.append("**Per-piece stats (datamined):**\n" + "\n".join(rows))
    pl = price_line(any_e)
    if pl:
        body.append(f"**Prices (per piece):** {pl}.")
    rs = race_str(any_e["races"])
    fm = [
        f"slug: {y(slug)}",
        f"name: {y(name)}",
        'slot: "set"',
        f"stats: {{ health: {tot['health']}, ki: {tot['ki']}, stamina: {tot['stamina']}, basic: {tot['basic']}, strike: {tot['strike']}, blast: {tot['blast']} }}",
    ]
    if rs:
        fm.append(f"race: {y(rs)}")
    src_txt = any_e["how"].replace("Where to Get: ", "") if any_e["how"] else ""
    if any_e["buy"]:
        src_txt = (
            src_txt + "; " if src_txt else ""
        ) + f"Clothing Shop {any_e['buy']:,} Zeni per piece"
    if src_txt:
        fm.append(f"source: {y(src_txt)}")
    fm.append(
        f"summary: {y(f'Clothing set ({len(pieces)} piece(s)); set total ' + ' | '.join(f'{k} {v:+d}' for k, v in tot.items() if v) + ('.' if any(tot.values()) else 'no net stat change.'))}"
    )
    write_md(CONTENT / "equipment" / f"{slug}.md", fm, "\n\n".join(body))
    n_set += 1
print(f"new costume sets: {n_set}")

# ------------------------------------------------ items --------------------

it_names = existing_names("items")
it_slugs = existing_slugs("items")


def item_pages(cat_key: str, category_for) -> int:
    count = 0
    for e in items_ref[cat_key]:
        if norm(e["name"]) in it_names or not e["name"] or e["name"].startswith("<"):
            continue
        slug = slugify(e["name"])
        if slug in it_slugs:
            slug = f"{slug}-{cat_key}"
        it_slugs.add(slug)
        cat = category_for(e)
        body = [f"**{e['name']}** ({cat})."]
        if e["info"]:
            body.append(f"**Official description:** {e['info']}")
        if e["how"]:
            body.append(f"**{e['how']}**")
        pl = price_line(e)
        if pl:
            body.append(f"**Prices:** {pl}.")
        fm = [
            f"slug: {y(slug)}",
            f"name: {y(e['name'])}",
            f"category: {y(cat)}",
        ]
        if e["info"]:
            fm.append(f"effect: {y(e['info'].split(chr(10))[0])}")
        src_txt = e["how"].replace("Where to Get: ", "") if e["how"] else ""
        if e["buy"]:
            src_txt = (
                src_txt + "; " if src_txt else ""
            ) + f"Item Shop {e['buy']:,} Zeni"
        if src_txt:
            fm.append(f"source: {y(src_txt)}")
        write_md(CONTENT / "items" / f"{slug}.md", fm, "\n\n".join(body))
        count += 1
    return count


n_b = item_pages(
    "battle", lambda e: "Recovery" if "capsule" in e["name"].lower() else "Battle Item"
)
n_m = item_pages("material", lambda e: "Material")
n_x = item_pages("extra", lambda e: "Key Item")
print(f"new items: battle={n_b} material={n_m} extra={n_x}")
print("DONE")
