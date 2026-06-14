# Validate guide wikilinks against the slug index + check TOC anchors vs heading ids.
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import autolink

pages = autolink.load_pages()
bare = autolink.build_bare_index(pages)
qualified = {f"{p['collection']}/{p['slug']}" for p in pages}
all_slugs = set(bare) | qualified


def norm(s: str) -> str:
    return re.sub(r"\s+", "-", s.strip().lower())


for p in pages:
    if p["collection"] == "glossary":
        for a in p.get("aliases", []) or []:
            all_slugs.add(norm(a))


def heading_id(text: str, seen: dict) -> str:
    t = re.sub(r"[*`_]", "", text)
    t = re.sub(r"\[\[([^\]|]+)\|([^\]]+)\]\]", r"\2", t)
    t = re.sub(r"\[\[([^\]|]+)\]\]", r"\1", t)
    t = re.sub(r"&[a-z#0-9]+;", " ", t, flags=re.I)
    t = t.lower()
    t = re.sub(r"[^a-z0-9]+", "-", t).strip("-") or "section"
    n = seen.get(t, 0)
    seen[t] = n + 1
    return t if n == 0 else f"{t}-{n + 1}"


bad_links, bad_anchors = [], []
for f in sorted(Path("content/guides").glob("*.md")):
    raw = f.read_text(encoding="utf-8")
    body = raw.split("---", 2)[2]
    # wikilink targets
    for m in re.finditer(r"\[\[([^\]|]+)(?:\|[^\]]*)?\]\]", body):
        t = norm(m.group(1))
        if t not in all_slugs:
            bad_links.append((f.name, m.group(1)))
    # heading ids vs TOC hrefs
    seen = {}
    ids = {heading_id(h, seen) for h in re.findall(r"^##+\s+(.+)$", body, re.M)}
    for href in re.findall(r'href="#([^"]+)"', body):
        if href not in ids:
            bad_anchors.append((f.name, href))

print("bad wikilinks:", len(bad_links))
for n, t in bad_links:
    print("  ", n, "::", t)
print("bad TOC anchors:", len(bad_anchors))
for n, a in bad_anchors:
    print("  ", n, "::", a)
