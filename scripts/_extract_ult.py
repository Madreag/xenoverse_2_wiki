import re
import sys

# One-off helper: parse a scraped skill-table markdown dump into rows, then print
# the cells for selected skills. Pass the scrape file path as the first argument,
# optionally followed by skill names to look up.
if len(sys.argv) < 2:
    sys.exit("usage: python _extract_ult.py <scrape.md> [skill name ...]")
p = sys.argv[1]
t = open(p, encoding="utf-8").read()


def clean(s):
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)
    s = s.replace("<br>", " ")
    s = s.replace(chr(92), "")
    s = re.sub(r"\s+", " ", s)
    return s.strip()


# rows are separated by literal backslash-n
lines = t.split(chr(92) + "n")
idx = {}
for l in lines:
    l = l.strip()
    if not l.startswith("| ["):
        continue
    cells = l.split(" | ")
    m = re.match(r"\| \[([^\]]+)\]", cells[0])
    if not m:
        continue
    name = clean(m.group(1))
    idx[name] = cells
print("TOTAL ROWS:", len(idx))
targets = (
    sys.argv[2:]
    if len(sys.argv) > 2
    else [
        "Evil Explosion (Ultimate)",
        "Light Grenade (Ultimate)",
        "Super Dragon Flight (Ultimate)",
        "Gigantic Ki Blast",
        "Final Galick Rush",
        "Energy Jet",
        "Lovely Showtime",
        "Cookie Beam",
        "Zetsumei Bullet",
    ]
)
for tg in targets:
    key = tg if tg in idx else next((k for k in idx if tg.lower() in k.lower()), None)
    if not key:
        print("=== %s NOTFOUND" % tg)
        print()
        continue
    cells = [clean(c) for c in idx[key]]
    print("=== %s (key=%s) | %d cells ===" % (tg, key, len(cells)))
    for i, c in enumerate(cells):
        print("  [%d] %s" % (i, c[:480]))
    print()
