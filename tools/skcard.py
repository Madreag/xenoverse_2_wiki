"""skcard.py — print the datamined card for a skill by name or content file.

Usage:
  python tools/skcard.py "Kamehameha"
  python tools/skcard.py --file kamehameha.md [more.md ...]

Joins ref/skills.json (cus + skill_item.idb shop data) with msg.json skill
name/info/how tables. Skill msg keys are <prefix>_%04d keyed by cus id2
(suffix join — NOT the msg row id field, unlike the idb join).
"""

import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REF = ROOT / "data-mined" / "ref" / "skills.json"
MSG = ROOT / "data-mined" / "msg.json"
CONTENT = ROOT / "content" / "skills"

CATS = {
    "super": "spe_skill",
    "ultimate": "ult",
    "evasive": "avoid_skill",
    "awaken": "met_skill",
}
MSG_TABLES = {
    "super": "spa",
    "ultimate": "ult",
    "evasive": "esc",
    "awaken": "met",
}


def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", s.lower())


def clean(s: str) -> str:
    return html.unescape(s).replace("\\n", " ").strip()


def load() -> list[dict]:
    skills = json.load(open(REF, encoding="utf-8"))
    msg = json.load(open(MSG, encoding="utf-8"))

    def table(cat: str, kind: str) -> dict[int, str]:
        t = msg.get(f"proper_noun_skill_{MSG_TABLES[cat]}_{kind}_en", [])
        out: dict[int, str] = {}
        for row in t:
            m = re.search(r"(\d+)$", row["name"])
            if m:
                out[int(m.group(1))] = clean(" / ".join(row["lines"]))
        return out

    entries = []
    for cat in CATS:
        names = table(cat, "name")
        infos = table(cat, "info")
        hows = table(cat, "how")
        for s in skills.get(cat, []):
            id2 = s["id2"]
            name = s.get("name") or names.get(id2, "")
            if not name:
                continue
            entries.append(
                {
                    "cat": cat,
                    "code": s.get("code", ""),
                    "id2": id2,
                    "name": name,
                    "races": s.get("races", []),
                    "shop": s.get("shop", {}),
                    "info": infos.get(id2, ""),
                    "how": hows.get(id2, ""),
                }
            )
    return entries


def show(rows: list[dict]) -> None:
    by_name: dict[str, list[dict]] = {}
    for r in rows:
        by_name.setdefault(r["name"], []).append(r)
    for name, group in by_name.items():
        ids = [f"{r['cat']}:{r['id2']}" for r in group]
        print(f"### {name}  ({', '.join(ids)})")
        for r in group:
            sh = r["shop"] or {}
            bits = [f"cat={r['cat']}", f"code={r['code']}", f"id2={r['id2']}"]
            if r["races"] and r["races"] != ["ALL"]:
                bits.append("races=" + ",".join(r["races"]))
            if sh:
                bits.append(
                    f"buy={sh.get('buy', 0)} sell={sh.get('sell', 0)} "
                    f"tp={sh.get('tp', 0)} stp={sh.get('stp', 0)} stars={sh.get('stars', 0)}"
                )
            print("  " + "  ".join(bits))
            if r["how"]:
                print(f"  how: {r['how']}")
            if r["info"]:
                print(f"  info: {r['info']}")
        print()


def lookup(entries: list[dict], query: str) -> list[dict]:
    q = norm(query)
    exact = [e for e in entries if norm(e["name"]) == q]
    if exact:
        return exact
    return [e for e in entries if q in norm(e["name"])]


def main() -> None:
    entries = load()
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        return
    if args[0] == "--file":
        for fname in args[1:]:
            path = CONTENT / fname
            text = path.read_text(encoding="utf-8")
            m = re.search(r'^name:\s*"?(.+?)"?\s*$', text, re.M)
            if not m:
                print(f"== {fname}: NO name: in frontmatter ==")
                continue
            print(f"== {fname} ==")
            rows = lookup(entries, m.group(1))
            if rows:
                show(rows)
            else:
                print(f"  NO MATCH for {m.group(1)!r}\n")
    else:
        rows = lookup(entries, " ".join(args))
        if rows:
            show(rows)
        else:
            print("NO MATCH")


if __name__ == "__main__":
    main()
