"""Print datamined super-soul cards for the audit loop.

Usage: python tools/sscard.py "Quote one" "Quote two" ...
Or:    python tools/sscard.py --file slug.md ... (reads name: from content/super-souls/<file>)
"""

from __future__ import annotations

import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
souls = json.loads(
    (ROOT / "data-mined/ref/supersouls.json").read_text(encoding="utf-8")
)


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "", s.lower())


by_norm: dict[str, list[dict]] = {}
for s in souls:
    by_norm.setdefault(norm(s["name"]), []).append(s)


def show(query: str) -> None:
    k = norm(query)
    hits = by_norm.get(k, [])
    if not hits:
        hits = [
            s for kk, lst in by_norm.items() if kk and (k in kk or kk in k) for s in lst
        ]
        if not hits:
            print(f"### {query}: NO MATCH")
            return
        names = {h["name"] for h in hits}
        if len(names) > 4:
            print(f"### {query}: {len(names)} fuzzy names: {sorted(names)[:8]}")
            return
    # group duplicate idb rows (boost tiers / reissues) by name
    by_name: dict[str, list[dict]] = {}
    for h in hits:
        by_name.setdefault(h["name"], []).append(h)
    for name, rows in by_name.items():
        rows.sort(key=lambda r: r["id"])
        best = max(rows, key=lambda r: (bool(r.get("how")), r["buy"] > 0, -r["id"]))
        ids = [r["id"] for r in rows]
        print(f"### {name}  (idb rows: {ids})")
        print(
            f"  stars={best['stars']} buy={best['buy']} sell={best['sell']} tp={best['tp']} stp={best['stp']}"
        )
        hows = {r.get("how") or "" for r in rows} - {""}
        for how in sorted(hows):
            print(f"  how: {how}")
        infos = {(r.get("info") or "").strip() for r in rows} - {""}
        for i, info in enumerate(sorted(infos)):
            tag = f"  info{'' if len(infos) == 1 else f' v{i + 1}'}: "
            print(tag + info.replace("\n", " / "))


if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--file":
        for fn in args[1:]:
            txt = (ROOT / "content/super-souls" / fn).read_text(encoding="utf-8")
            m = re.search(r'^name: "(.*)"$', txt, re.M)
            print(f"== {fn} ==")
            if m:
                show(m.group(1).replace('\\"', '"'))
            else:
                print("  (no name: in frontmatter)")
    else:
        for q in args:
            show(q)
