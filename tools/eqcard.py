"""Print datamined equipment cards for the audit loop.

Usage: python tools/eqcard.py "Name One" "Name Two" ...
Or:    python tools/eqcard.py --file pq-slug.md ... (reads name: from content/equipment/<file>)
"""

from __future__ import annotations

import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
cards = json.loads(
    (ROOT / "data-mined/ref/equip_cards.json").read_text(encoding="utf-8")
)

STAT_KEYS = ["hea", "ki", "stm", "atk", "basic_ki_attack", "str", "bla"]
SLOT_LABEL = {
    "top": "Upper",
    "bottom": "Lower",
    "gloves": "Hands",
    "shoes": "Feet",
    "accessory": "Accessory",
}


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "", s.lower())


def show(query: str) -> None:
    k = norm(query)
    card = cards.get(k)
    if not card:
        # fuzzy: containment
        hits = [c for kk, c in cards.items() if k in kk or kk in k]
        if len(hits) == 1:
            card = hits[0]
        else:
            print(
                f"### {query}: NO MATCH ({len(hits)} fuzzy: {[h['name'] for h in hits[:6]]})"
            )
            return
    print(f"### {card['name']}")
    for slot, entries in card["slots"].items():
        for e in entries:
            pts = {kk: round(e["stats"][kk]) for kk in STAT_KEYS if e["stats"].get(kk)}
            extras = {kk: v for kk, v in e.get("extra_effects", {}).items()}
            print(
                f"  [{SLOT_LABEL[slot]}] stars={e['stars']} buy={e['buy']} sell={e['sell']} tp={e['tp']} stp={e['stp']} races={','.join(e['races']) if len(e['races']) < 8 else 'ALL'}"
            )
            print(
                f"    stats: {pts if pts else 'none'}{' extras: ' + str(extras) if extras else ''}"
            )
            if e["how"]:
                print(f"    how: {e['how']}")
            if e["info"]:
                print(f"    info: {e['info'][:110]}")


if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--file":
        for fn in args[1:]:
            txt = (ROOT / "content/equipment" / fn).read_text(encoding="utf-8")
            m = re.search(r'^name: "(.*)"$', txt, re.M)
            print(f"== {fn} ==")
            if m:
                show(m.group(1).replace('\\"', '"'))
    else:
        for q in args:
            show(q)
