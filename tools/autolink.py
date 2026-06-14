"""Auto-link page-name mentions across all content collections.

Mirrors lib/content.ts getSlugIndex() resolution: bare [[slug]] resolves with
collection priority (transformations, races, skills, super-souls, mentors,
qq-bangs, dlc, parallel-quests, game-modes, guides, characters, equipment,
items, expert-missions, story, time-rifts, raids, challenges, glossary).
Where a character's slug is shadowed by a mentor page, links use the
collection-qualified form (characters/<slug>) added to the index for this.

Policy:
  - body text only (frontmatter untouched)
  - protected: code spans, existing [[wikilinks]], markdown links, headings
  - case-sensitive whole-word match of display names (+ curated aliases)
  - first occurrence per target per file; self-links skipped
  - longest-name-first matching

Usage: python tools/autolink.py [--dry] [--limit N] [--only collection]
"""

from __future__ import annotations
import re
import sys
import json
from pathlib import Path
from collections import defaultdict

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"

# index priority must mirror lib/content.ts getSlugIndex()
INDEX_ORDER = [
    "transformations",
    "races",
    "skills",
    "super-souls",
    "mentors",
    "qq-bangs",
    "dlc",
    "parallel-quests",
    "game-modes",
    "guides",
    "characters",
    "equipment",
    "items",
    "expert-missions",
    "story",
    "time-rifts",
    "raids",
    "challenges",
    "patches",
    "glossary",
]

FM_RE = re.compile(r"^---\r?\n(.*?)\r?\n---\r?\n?", re.S)


def fm_field(fm: str, key: str) -> str | None:
    m = re.search(rf'^{key}:\s*"?([^"\n]+?)"?\s*$', fm, re.M)
    return m.group(1).strip() if m else None


def fm_list_inline(fm: str, key: str) -> list[str]:
    m = re.search(rf"^{key}:\s*\[(.*?)\]\s*$", fm, re.M)
    if not m:
        return []
    return [p.strip().strip('"').strip("'") for p in m.group(1).split(",") if p.strip()]


def roster_names(fm: str) -> list[str]:
    return [
        m.group(1).strip()
        for m in re.finditer(r'rosterName:\s*"?([^"\n]+?)"?\s*$', fm, re.M)
    ]


def load_pages():
    pages = []  # dicts: collection, slug, name, aliases, path
    for coll_dir in sorted(CONTENT.iterdir()):
        if not coll_dir.is_dir():
            continue
        coll = coll_dir.name
        for p in sorted(coll_dir.glob("*.md")):
            text = p.read_text(encoding="utf-8")
            m = FM_RE.match(text)
            if not m:
                continue
            fm = m.group(1)
            slug = fm_field(fm, "slug") or p.stem
            name = (
                fm_field(fm, "name")
                or fm_field(fm, "term")
                or fm_field(fm, "title")
                or ""
            )
            aliases = fm_list_inline(fm, "aliases")
            variations = roster_names(fm)
            pages.append(
                dict(
                    collection=coll,
                    slug=slug,
                    name=name,
                    aliases=aliases,
                    variations=variations,
                    path=p,
                )
            )
    return pages


def build_bare_index(pages):
    """slug -> collection that wins the bare-[[slug]] lookup (mirror of content.ts)."""
    order = {c: i for i, c in enumerate(INDEX_ORDER)}
    win: dict[str, str] = {}
    for pg in sorted(pages, key=lambda x: order.get(x["collection"], 99)):
        win.setdefault(pg["slug"], pg["collection"])
    return win


STRIP_PAREN_COLLECTIONS = {"transformations", "game-modes", "races"}
GENERIC_SKIP = {
    "Scale",
    "Uniform",
    "Milk",
    "Mushroom",
    "Carrot",
    "Lettuce",
    "Gift",
    "Level",
    "Charge",
    "Formation!",  # too generic / collide with prose
    "Time Patroller",  # cac-glossary alias; usually means NPC patrollers in prose
    "Die!",  # super soul; false-positives inside quest titles (PQ 47 "Daddy! Don't Die!")
}
MIN_LEN = 3
SHORT_ALLOW = {"Fu"}


def build_targets(pages, bare_index):
    """ordered dict matchText -> (linkTarget, ownerKey). First writer wins."""
    targets: dict[str, tuple[str, str]] = {}
    by_coll = defaultdict(list)
    for pg in pages:
        by_coll[pg["collection"]].append(pg)

    def put(text, target, owner):
        text = text.strip()
        if not text or len(text) < MIN_LEN and text not in SHORT_ALLOW:
            return
        if text in GENERIC_SKIP:
            return
        if re.fullmatch(r"[A-Za-z]", text):
            return
        targets.setdefault(text, (target, owner))

    def link_for(pg):
        coll, slug = pg["collection"], pg["slug"]
        return slug if bare_index.get(slug) == coll else f"{coll}/{slug}"

    def add_page_names(pg, strip_paren=False):
        owner = f"{pg['collection']}/{pg['slug']}"
        tgt = link_for(pg)
        put(pg["name"], tgt, owner)
        if strip_paren and "(" in pg["name"]:
            base = re.sub(r"\s*\(.*?\)\s*$", "", pg["name"]).strip()
            if len(base) >= 4:
                put(base, tgt, owner)

    # 1. transformations (with paren-strip), then characters (+variations)
    for pg in by_coll["transformations"]:
        add_page_names(pg, strip_paren=True)
    for pg in by_coll["characters"]:
        add_page_names(pg)
        owner = f"characters/{pg['slug']}"
        for v in pg["variations"]:
            put(v, link_for(pg), owner)

    # manual character aliases
    char_alias = {
        "Mr. Satan": "hercule",
        "Chronoa": "supreme-kai-of-time",
        "Majin Buu": "buu",
        "Kid Buu": "buu",
        "Super Buu": "buu",
        "Buuhan": "buu",
        "Majuub": "buu",
        "Future Trunks": "trunks",
        "Kid Trunks": "trunks",
        "Xeno Trunks": "trunks",
        "Future Gohan": "gohan",
        "Teen Gohan": "gohan",
        "Kid Gohan": "gohan",
        "Great Saiyaman": "gohan",
        "Tien Shinhan": "tien",
        "Syn Shenron": "omega-shenron",
        "Super Baby 2": "baby",
    }
    for text, slug in char_alias.items():
        pg = next((x for x in by_coll["characters"] if x["slug"] == slug), None)
        if pg:
            targets.setdefault(text, (link_for(pg), f"characters/{slug}"))

    # 2. the rest, in resolution-friendly order
    for coll in [
        "skills",
        "items",
        "equipment",
        "super-souls",
        "story",
        "time-rifts",
        "game-modes",
        "races",
        "dlc",
        "expert-missions",
        "raids",
        "challenges",
        "qq-bangs",
        "guides",
        "mentors",
        "parallel-quests",
    ]:
        for pg in by_coll.get(coll, []):
            if coll == "parallel-quests":
                continue  # handled by number aliases below
            if coll == "guides":
                add_page_names(pg)
                continue
            add_page_names(pg, strip_paren=(coll in STRIP_PAREN_COLLECTIONS))

    # PQ number aliases:  "PQ 8" / "Parallel Quest 8" -> pq-8
    for pg in by_coll.get("parallel-quests", []):
        m = re.fullmatch(r"pq-(\d+)", pg["slug"])
        if not m:
            continue
        n = m.group(1)
        owner = f"parallel-quests/{pg['slug']}"
        tgt = link_for(pg)
        targets.setdefault(f"PQ {n}", (tgt, owner))
        targets.setdefault(f"Parallel Quest {n}", (tgt, owner))

    # glossary terms + aliases
    for pg in by_coll.get("glossary", []):
        owner = f"glossary/{pg['slug']}"
        tgt = link_for(pg)
        put(pg["name"], tgt, owner)
        for a in pg["aliases"]:
            put(a, tgt, owner)

    # misc manual aliases
    manual = {
        "Crystal Raid": "crystal-raids",
        "Crystal Raids": "crystal-raids",
        "Super Saiyan God Super Saiyan": "super-saiyan-blue",
        "SSGSS": "super-saiyan-blue",
        "Super Saiyan Blue": "super-saiyan-blue",
        "SSGSS Evolved": "super-saiyan-blue-evolved",
        "Golden Form": "turn-golden",
        "Majin Buu's House": "buus-house",
        "Buu's House": "buus-house",
        "Guru's House": "gurus-house",
        "Frieza's Spaceship": "friezas-spaceship",
        "Hercule's House": "hercules-house",
        "Capsule Corp": "capsule-corp",
        "Warrior of Hope": "future-trunks-warrior-of-hope",
        "Super Pack 1": "super-pack-1",
        "Super Pack 2": "super-pack-2",
        "Super Pack 3": "super-pack-3",
        "Super Pack 4": "super-pack-4",
        "FUTURE SAGA Chapter 1": "future-saga-chapter-1",
        "FUTURE SAGA Chapter 2": "future-saga-chapter-2",
        "FUTURE SAGA Chapter 3": "future-saga-chapter-3",
        "FUTURE SAGA Chapter 4": "future-saga-chapter-4",
        "DAIMA Pack": "daima-pack",
        "Hero Colosseum": "hero-colosseum",
        "Expert Mission": "expert-missions",
        "Expert Missions": "expert-missions",
    }
    for text, target in manual.items():
        targets.setdefault(text, (target, f"manual/{target}"))
    return targets


PROTECT_RES = [
    re.compile(r"\[\[[^\]]*\]\]"),  # existing wikilinks
    re.compile(r"`[^`\n]*`"),  # inline code
    re.compile(r"!?\[[^\]]*\]\([^)]*\)"),  # markdown links/images
    re.compile(r"^#.*$", re.M),  # headings
]

# raw HTML blocks (guide TOCs, callouts, charts) — markdown links don't render
# inside them, so never insert wikilinks there. Matched with depth tracking (not a
# single regex) so a nested same-tag element whose inner closing tag sits at column 0
# doesn't end the block early and leave its tail unprotected.


def html_block_spans(body: str):
    spans = []
    lines = body.splitlines(keepends=True)
    offsets, off = [], 0
    for ln in lines:
        offsets.append(off)
        off += len(ln)
    i = 0
    while i < len(lines):
        if re.match(r"<(nav|div|table)\b", lines[i]):  # column-0 open tag
            tag = re.match(r"<(\w+)", lines[i]).group(1)
            depth, j = 0, i
            while j < len(lines):
                depth += len(re.findall(rf"<{tag}\b", lines[j]))
                depth -= len(re.findall(rf"</{tag}>", lines[j]))
                if depth <= 0:
                    spans.append((offsets[i], offsets[j] + len(lines[j])))
                    break
                j += 1
            else:
                spans.append((offsets[i], len(body)))
                j = len(lines) - 1
            i = j + 1
            continue
        i += 1
    return spans


def masked_spans(body: str):
    spans = []
    for rx in PROTECT_RES:
        for m in rx.finditer(body):
            spans.append((m.start(), m.end()))
    spans.extend(html_block_spans(body))
    spans.sort()
    return spans


def in_spans(spans, s, e):
    for a, b in spans:
        if s < b and e > a:
            return True
        if a >= e:
            break
    return False


def process(pages, targets, dry=False, only=None, limit=None):
    # one regex, longest-first
    keys = sorted(targets.keys(), key=len, reverse=True)
    big = re.compile(
        r"(?<![A-Za-z0-9_\[/|])("
        + "|".join(re.escape(k) for k in keys)
        + r")(?![A-Za-z0-9_])"
    )
    own_by_path = {pg["path"]: pg for pg in pages}
    stats = dict(files_changed=0, links_added=0)
    per_name = defaultdict(int)
    samples = []
    files = [pg["path"] for pg in pages if not only or pg["collection"] == only]
    if limit:
        files = files[:limit]
    for path in files:
        pg = own_by_path[path]
        own_key = f"{pg['collection']}/{pg['slug']}"
        own_texts = {pg["name"]} | set(pg["variations"])
        text = path.read_text(encoding="utf-8")
        m = FM_RE.match(text)
        if not m:
            continue
        fm_end = m.end()
        body = text[fm_end:]
        spans = masked_spans(body)
        # don't add a second link to a target the page already links by hand
        used: set[str] = {
            wm.group(1).strip().lower().replace(" ", "-")
            for wm in re.finditer(r"\[\[([^\]|]+)(?:\|[^\]]*)?\]\]", body)
        }
        out, last = [], 0
        added = 0
        for mt in big.finditer(body):
            s, e, word = mt.start(1), mt.end(1), mt.group(1)
            tgt, owner = targets[word]
            if owner == own_key or word in own_texts:
                continue
            if tgt in used:
                continue
            if in_spans(spans, s, e):
                continue
            if s < last:
                continue
            out.append(body[last:s])
            out.append(f"[[{tgt}|{word}]]")
            last = e
            used.add(tgt)
            added += 1
            per_name[word] += 1
            if len(samples) < 40 and added <= 2:
                ctx = body[max(0, s - 30) : min(len(body), e + 30)].replace("\n", " ")
                samples.append(f"{path.name}: ...{ctx}...")
        if added:
            out.append(body[last:])
            stats["files_changed"] += 1
            stats["links_added"] += added
            if not dry:
                path.write_text(text[:fm_end] + "".join(out), encoding="utf-8")
    return stats, per_name, samples


if __name__ == "__main__":
    dry = "--dry" in sys.argv
    only = None
    limit = None
    if "--only" in sys.argv:
        only = sys.argv[sys.argv.index("--only") + 1]
    if "--limit" in sys.argv:
        limit = int(sys.argv[sys.argv.index("--limit") + 1])
    pages = load_pages()
    bare = build_bare_index(pages)
    targets = build_targets(pages, bare)
    print(f"pages: {len(pages)}, link targets: {len(targets)}")
    stats, per_name, samples = process(pages, targets, dry=dry, only=only, limit=limit)
    print(
        f"{'DRY RUN — ' if dry else ''}files changed: {stats['files_changed']}, links added: {stats['links_added']}"
    )
    top = sorted(per_name.items(), key=lambda x: -x[1])[:30]
    print("top linked names:", json.dumps(top, ensure_ascii=False))
    print("\nsamples:")
    for s in samples[:25]:
        print(" ", s)
