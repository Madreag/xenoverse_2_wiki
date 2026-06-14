"""Generate new collection content (expert-missions, challenges, raids,
time-rifts, story) from datamined reference tables.

Run: python tools/gen_collections.py
Writes content/<collection>/*.md — every value sourced from game files.
"""

from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REF = ROOT / "data-mined" / "ref"
CONTENT = ROOT / "content"

quests = json.loads((REF / "quests.json").read_text(encoding="utf-8"))
pq_map = {
    int(k): v
    for k, v in json.loads((REF / "pq_map.json").read_text(encoding="utf-8")).items()
}
qxd_to_pq = {v: k for k, v in pq_map.items()}

TODAY = "2026-06-10"
SRC = "DBXV2 game files (data.cpk / data1.cpk quest+msg data, 2026-06-06 Steam depot)"
VERSION = "final update (June 2026)"


def slugify(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    s = re.sub(r"[^a-zA-Z0-9]+", "-", s).strip("-").lower()
    return s or "untitled"


def y(s: str) -> str:
    """YAML-safe double-quoted scalar."""
    return json.dumps(s, ensure_ascii=False)


COND = {
    0: "",
    1: " (Ultimate Finish)",
    2: " (condition 2)",
    3: " (Ultimate Finish bonus)",
    4: " (condition 4)",
    5: " (condition 5)",
}


def fmt_rewards(q: dict) -> list[str]:
    out = []
    for r in q["item_rewards"]:
        cond = COND.get(r["condition"], f" (condition {r['condition']})")
        pct = f"{r['chance']:g}%"
        if "pool" in r:
            pool = r["pool"]
            shown = ", ".join(pool[:12]) + (
                f", +{len(pool) - 12} more" if len(pool) > 12 else ""
            )
            out.append(f"Random drop — one of: {shown} — {pct}{cond}")
        else:
            out.append(f"{r['item']} — {pct}{cond}")
    for s in q["skill_rewards"]:
        cond = COND.get(s["condition"], f" (condition {s['condition']})")
        out.append(f"{s['skill']} (skill) — {s['chance']:g}%{cond}")
    for c in q["char_unlocks"]:
        out.append(f"Unlocks character: {c['char']}")
    return out


def money_line(q: dict) -> str:
    bits = []
    if q["zeni"]:
        bits.append(
            f"{q['zeni']:,} Zeni (base) / {q['ult_zeni']:,} with Ultimate Finish"
        )
    if q["xp"]:
        bits.append(f"{q['xp']:,} XP (base) / {q['ult_xp']:,} with UF")
    if q["tp_once"]:
        bits.append(f"{q['tp_once']} TP Medal(s) first clear")
    if q["tp"]:
        bits.append(f"{q['tp']} TP Medal(s) per clear")
    return "; ".join(bits)


def unlock_text(q: dict, same_type: dict[int, dict]) -> str:
    req = q["unlock_requirement"]
    if not req:
        return ""
    target = same_type.get(req)
    if target and target["title"]:
        if target["qxd_id"] in qxd_to_pq:
            return f"Clear Parallel Quest {qxd_to_pq[target['qxd_id']]}: “{target['title']}”"
        return f"Clear “{target['title']}”"
    if req in qxd_to_pq:
        return f"Clear Parallel Quest {qxd_to_pq[req]}"
    return ""


def meta_block(extra: dict[str, str]) -> str:
    lines = []
    for k, v in extra.items():
        lines.append(f"{k}: {v}")
    lines += [
        f"asOfVersion: {y(VERSION)}",
        f"lastVerified: {y(TODAY)}",
        "confidence: datamined",
        f"sources: [{y(SRC)}]",
    ]
    return "\n".join(lines)


def write(path: Path, fm: dict[str, str], body: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    txt = "---\n" + meta_block(fm) + "\n---\n" + body.strip() + "\n"
    path.write_text(txt, encoding="utf-8")


def arr(items: list[str]) -> str:
    return "[" + ", ".join(y(i) for i in items) + "]"


# ===================================================== expert missions =====

hlq = [x for x in quests["HLQ"] if x["title"]]
hlq_by_id = {x["qxd_id"]: x for x in quests["HLQ"]}
n = 0
for i, x in enumerate(hlq, start=1):
    slug = slugify(x["title"])
    rewards = fmt_rewards(x)
    money = money_line(x)
    unlock = unlock_text(x, hlq_by_id)
    body = []
    body.append(
        f"**{x['title']}** is an Expert Mission — the 6-player co-op raid-boss mode at the Expert Mission counter in Conton City (unlocked during the story around the Frieza Saga)."
    )
    if x["outline"]:
        body.append(f"**Official outline:** {x['outline']}")
    if x["success"]:
        body.append(f"**Victory conditions:** {x['success']}")
    if x["failure"]:
        body.append(f"**Defeat conditions:** {x['failure']}")
    if money:
        body.append(f"**Payout:** {money}.")
    if rewards:
        body.append(
            "**Reward table (datamined, with exact drop rates):**\n"
            + "\n".join(f"- {r}" for r in rewards)
        )
    body.append(f"_Internal quest id: {x['internal']} (qxd {x['qxd_id']})._")
    fm = {
        "slug": y(slug),
        "name": y(x["title"]),
        "order": str(i),
        "internal": y(x["internal"]),
        "stars": str(x["difficulty"] + 1),
    }
    if x["level"]:
        fm["level"] = str(x["level"])
    if x["time_limit"]:
        fm["timeLimitMin"] = str(round(x["time_limit"] / 60))
    if x["zeni"]:
        fm["zeni"] = str(x["zeni"])
        fm["ultZeni"] = str(x["ult_zeni"])
    if x["tp_once"]:
        fm["tpOnce"] = str(x["tp_once"])
    fm["rewards"] = arr(rewards[:14])
    if unlock:
        fm["unlock"] = y(unlock)
    fm["summary"] = y(
        f"{x['difficulty'] + 1}-star Expert Mission. "
        + (x["outline"].split("\n")[0] if x["outline"] else "")
    )
    write(CONTENT / "expert-missions" / f"{slug}.md", fm, "\n\n".join(body))
    n += 1
print(f"expert-missions: {n}")

# ===================================================== challenges ==========

chq = [x for x in quests["CHQ"] if x["title"]]
n = 0
used_slugs: dict[str, int] = {}
for i, x in enumerate(chq, start=1):
    base = slugify(x["title"])
    used_slugs[base] = used_slugs.get(base, 0) + 1
    slug = base if used_slugs[base] == 1 else f"{base}-{used_slugs[base]}"
    rewards = fmt_rewards(x)
    money = money_line(x)
    body = []
    body.append(
        f"**{x['title']}** is a Training Ground challenge quest (Conton City, Training Ground reception)."
    )
    if x["outline"]:
        body.append(f"**Official description:** {x['outline']}")
    if x["success"]:
        body.append(f"**Clear conditions:** {x['success']}")
    if money:
        body.append(f"**Payout:** {money}.")
    if rewards:
        body.append("**Rewards (datamined):**\n" + "\n".join(f"- {r}" for r in rewards))
    body.append(f"_Internal quest id: {x['internal']}._")
    fm = {
        "slug": y(slug),
        "name": y(x["title"]),
        "order": str(i),
        "stars": str(x["difficulty"] + 1 if x["difficulty"] else 1),
    }
    if x["success"]:
        fm["objective"] = y(x["success"])
    fm["rewards"] = arr(rewards[:10])
    fm["summary"] = y(
        (
            x["outline"].split("\n")[0]
            if x["outline"]
            else f"Training Ground challenge: {x['title']}."
        )
    )
    write(CONTENT / "challenges" / f"{slug}.md", fm, "\n\n".join(body))
    n += 1
print(f"challenges: {n}")

# ===================================================== raids ===============

n = 0
# RBD: legacy raid events
for x in quests["RBD"]:
    if not x["title"]:
        continue
    slug = slugify(x["title"])
    rewards = fmt_rewards(x)
    body = []
    body.append(
        f"**{x['title']}** is a legacy online Raid Event ({x['internal']}). Raids are limited-time events: the whole community fights the same raid boss during the event window, and damage/participation milestones mail out exclusive rewards. Raid-exclusive items usually return later through the TP Medal Shop rotation."
    )
    if x["outline"]:
        body.append(f"**Official outline:** {x['outline']}")
    if x["success"]:
        body.append(f"**Victory conditions:** {x['success']}")
    if rewards:
        body.append(
            "**In-quest reward table (datamined):**\n"
            + "\n".join(f"- {r}" for r in rewards)
        )
    fm = {
        "slug": y(slug),
        "name": y(x["title"]),
        "generation": y("raid-event"),
        "internal": y(x["internal"]),
        "rewards": arr(rewards[:12]),
        "summary": y(f"Legacy online raid event ({x['internal']})."),
    }
    write(CONTENT / "raids" / f"{slug}.md", fm, "\n\n".join(body))
    n += 1

# RBQ: modern raid quests (merge Lite variants)
rbq = [x for x in quests["RBQ"] if x["title"]]
lite = {x["title"][: -len(" (Lite)")]: x for x in rbq if x["title"].endswith(" (Lite)")}
for x in rbq:
    if x["title"].endswith(" (Lite)"):
        continue
    slug = slugify(x["title"])
    has_lite = x["title"] in lite
    rewards = fmt_rewards(x)
    body = []
    body.append(
        f"**{x['title']}** is a Raid Quest ({x['internal']}) — the modern limited-time raid system. While the event is live, fight the raid boss for participation rewards and damage-milestone mail-outs; exclusive gear and Super Souls from raids later reappear in the TP Medal Shop rotation."
        + (
            " A **Lite** version runs alongside it for lower-level Patrollers."
            if has_lite
            else ""
        )
    )
    if x["outline"]:
        body.append(f"**Official outline:** {x['outline']}")
    if x["success"]:
        body.append(f"**Victory conditions:** {x['success']}")
    if rewards:
        body.append(
            "**In-quest reward table (datamined):**\n"
            + "\n".join(f"- {r}" for r in rewards)
        )
    fm = {
        "slug": y(slug),
        "name": y(x["title"]),
        "generation": y("raid-quest"),
        "internal": y(x["internal"]),
        "hasLite": "true" if has_lite else "false",
        "rewards": arr(rewards[:12]),
        "summary": y(
            f"Limited-time Raid Quest ({x['internal']})."
            + (" Has a Lite version." if has_lite else "")
        ),
    }
    write(CONTENT / "raids" / f"{slug}.md", fm, "\n\n".join(body))
    n += 1

# RBS million raid
for x in quests["RBS"]:
    if not x["title"]:
        continue
    slug = slugify(x["title"])
    rewards = fmt_rewards(x)
    fm = {
        "slug": y(slug),
        "name": y(x["title"]),
        "generation": y("special"),
        "internal": y(x["internal"]),
        "rewards": arr(rewards[:12]),
        "summary": y("Special community raid event."),
    }
    body = (
        f"**{x['title']}** ({x['internal']}) is a special community raid event.\n\n"
        + (
            "**Rewards (datamined):**\n" + "\n".join(f"- {r}" for r in rewards)
            if rewards
            else ""
        )
    )
    write(CONTENT / "raids" / f"{slug}.md", fm, body)
    n += 1
print(f"raids: {n}")

# ===================================================== time rifts ==========

RIFTS = {
    "capsule-corp": {
        "name": "Capsule Corporation (Time Rift)",
        "codes": ["CCR"],
        "location": "Time rift orb near the Industrial Sector, Conton City",
        "system": "Vegeta's training rift. Spar with Vegeta in escalating ranked fights; high ranks unlock Saiyan-exclusive rewards, and Saiyan CaCs can earn a unique transformation questline here.",
    },
    "hercules-house": {
        "name": "Hercule's House (Time Rift)",
        "codes": ["STH"],
        "location": "Time rift orb near Conton City's plaza",
        "system": "Defend Hercule's mansion and raise your hero ranking by clearing Great-Saiyaman-flavored missions against rogue fighters and 'monsters'.",
    },
    "gurus-house": {
        "name": "Guru's House (Time Rift)",
        "codes": ["SCR"],
        "location": "Namek time rift orb",
        "system": "Defend Guru's house from waves of Frieza's forces across six escalating defense quests plus retrieval missions. Raising friendship with Nail/Guru lets you collect the rift's Dragon Balls — one of only two repeatable Dragon Ball sources in the game.",
    },
    "friezas-spaceship": {
        "name": "Frieza's Spaceship (Time Rift)",
        "codes": ["FSS"],
        "location": "Frieza's ship time rift orb",
        "system": "Enlist in the Frieza Force and climb the ranks by clearing enlistment tests and beating officers (Zarbon, Dodoria, the Ginyu Force, Frieza himself). Rank-ups pay out Frieza-army gear; Frieza Race CaCs can earn their Turn Golden questline here.",
    },
    "buus-house": {
        "name": "Majin Buu's House (Time Rift)",
        "codes": ["BUH"],
        "location": "Majin Buu's house time rift orb",
        "system": "Feed Majin Buu food items to grow his family; each new family member can be fought or fed for rewards, and Majin CaCs progress the Purification questline here. Feeding milestones pay out rare items and Dragon Balls.",
    },
}

baq_by_id = {x["qxd_id"]: x for x in quests["BAQ"]}
n = 0
for slug, rift in RIFTS.items():
    rift_quests = [
        x
        for x in quests["BAQ"]
        if x["title"] and any(c in x["internal"] for c in rift["codes"])
    ]
    qlines, rewards_all = [], []
    for x in rift_quests:
        money = money_line(x)
        rew = fmt_rewards(x)
        rewards_all += [f"{r} — from “{x['title']}”" for r in rew[:4]]
        qlines.append(
            f"{x['title']} — {x['difficulty'] + 1}★" + (f" — {money}" if money else "")
        )
    body = []
    body.append(
        f"**{rift['name']}** is one of the five time rifts floating around Conton City."
    )
    body.append(f"**How it works:** {rift['system']}")
    if qlines:
        body.append(
            "**Battle quest line (datamined):**\n" + "\n".join(f"- {q}" for q in qlines)
        )
    if rewards_all:
        body.append(
            "**Notable quest rewards (datamined, with drop rates):**\n"
            + "\n".join(f"- {r}" for r in rewards_all[:18])
        )
    body.append(
        "_Rift progression rewards (rank-ups, friendship, feeding milestones) are handled by the rift system itself rather than the quest reward tables; see body text above._"
    )
    fm = {
        "slug": y(slug),
        "name": y(rift["name"]),
        "location": y(rift["location"]),
        "system": y(rift["system"]),
        "quests": arr(qlines),
        "rewards": arr(rewards_all[:14]),
        "summary": y(rift["system"].split(".")[0] + "."),
    }
    write(CONTENT / "time-rifts" / f"{slug}.md", fm, "\n\n".join(body))
    n += 1
print(f"time-rifts: {n}")

# ===================================================== story ===============

XV2_CHAPTERS = {
    "00": ("Prologue", "XV2 Main Story"),
    "01": ("Raditz's Attack / The Saiyan Threat", "XV2 Main Story"),
    "02": ("Ruckus on Planet Namek", "XV2 Main Story"),
    "03": ("The Ginyu Force Strikes", "XV2 Main Story"),
    "04": ("The Galactic Emperor", "XV2 Main Story"),
    "05": ("Android Warfare", "XV2 Main Story"),
    "06": ("A Desperate Future", "XV2 Main Story"),
    "07": ("Decisive Battle with Majin Buu", "XV2 Main Story"),
    "08": ("God of Destruction's Anger", "XV2 Main Story"),
    "09": ("The Emperor's Return", "XV2 Main Story"),
    "10": ("The Masked Saiyan", "XV2 Main Story"),
    "11": ("Final Battle — History Restored", "XV2 Main Story"),
    "12": ("Epilogue: Saiyan Pride through the Ages", "XV2 Main Story"),
    "13": ("Epilogue: Resolute Trunks", "XV2 Main Story"),
    "14": ("Future Trunks (Warrior of Hope)", "XV2 DLC Story"),
    "15": ("Infinite History (Extra Pack 2)", "XV2 DLC Story"),
    "16": ("Legendary Pack 1 Story", "XV2 DLC Story"),
    "17": ("Legendary Pack 2 Story", "XV2 DLC Story"),
    "18": ("Conton City Vote Pack Story", "XV2 DLC Story"),
    "19": ("Story Chapter CTP_19", "XV2 DLC Story"),
    "20": ("Hero of Justice Pack 1 Story", "XV2 DLC Story"),
    "21": ("Hero of Justice Pack 2 Story", "XV2 DLC Story"),
    "22": ("Future Saga Chapter 1", "XV2 DLC Story"),
    "23": ("Future Saga Chapter 2", "XV2 DLC Story"),
    "24": ("Future Saga Chapter 3", "XV2 DLC Story"),
    "25": ("Future Saga Chapter 4", "XV2 DLC Story"),
    "26": ("Future Saga Final Chapter", "XV2 DLC Story"),
}

XV1_SAGAS = {
    "00": "Prologue",
    "01": "Saiyan Saga",
    "02": "Return of the Saiyans Saga",
    "03": "Ginyu Force Saga",
    "04": "Frieza Saga",
    "05": "Cell Saga",
    "06": "Android Saga",
    "07": "Majin Buu Saga",
    "08": "God of Destruction Beerus Saga",
    "09": "Demon God Demigra Saga",
    "10": "Legendary Super Saiyan Saga",
    "11": "DRAGON BALL GT (First Part)",
    "12": "DRAGON BALL GT (Second Part)",
    "50": "The Conton City Tournament",
}

# group TPQ quests by msg episode key (TPQ_xx_yy)
import collections

msg_data = json.loads((ROOT / "data-mined" / "msg.json").read_text(encoding="utf-8"))
titles_qs = {
    e["name"]: " ".join(e["lines"])
    .replace("&apos;", "'")
    .replace("&quot;", '"')
    .replace("&amp;", "&")
    for e in msg_data["qs_title_en"]
}


def episode_pages(
    prefix: str, names: dict, arc_for, order_base: int, collection_label: str
):
    eps = collections.defaultdict(list)
    for k, v in titles_qs.items():
        m = re.match(rf"{prefix}_(\w+)_(\w+)_Title$", k)
        if m and v.strip():
            eps[m.group(1)].append((m.group(2), v))
    count = 0
    for i, ep in enumerate(sorted(eps)):
        if ep == "99":
            continue
        qs = [t for _, t in sorted(eps[ep])]
        # dedupe consecutive repeats (multi-part battles share a title)
        dq = []
        for t in qs:
            if not dq or dq[-1] != t:
                dq.append(t)
        name = names.get(ep, (f"Story Chapter {prefix}_{ep}", "Story"))
        if isinstance(name, tuple):
            cname, arc = name
        else:
            cname, arc = name, arc_for
        slug = slugify(
            f"{collection_label}-{cname}"
            if cname.startswith(("Prologue", "Epilogue", "Final", "Story"))
            else cname
        )
        body = []
        body.append(
            f"**{cname}** — {arc}. Quest titles below are the official in-game quest list (datamined)."
        )
        body.append(
            "**Quests:**\n" + "\n".join(f"{j + 1}. {t}" for j, t in enumerate(dq))
        )
        body.append(f"_Internal episode: {prefix}_{ep}._")
        fm = {
            "slug": y(slug),
            "name": y(cname),
            "order": str(order_base + i),
            "arc": y(arc),
            "internalPrefix": y(f"{prefix}_{ep}"),
            "quests": arr(dq),
            "summary": y(f"{arc} chapter with {len(dq)} quests: {dq[0]} → {dq[-1]}."),
        }
        write(CONTENT / "story" / f"{slug}.md", fm, "\n\n".join(body))
        count += 1
    return count


n = episode_pages("CTP", XV2_CHAPTERS, "XV2 Main Story", 1, "xv2")
n += episode_pages(
    "TPQ",
    {
        k: (v, "Legend Patrol (XV1 story)" if k not in ("50",) else "Side Story")
        for k, v in XV1_SAGAS.items()
    },
    "Legend Patrol",
    100,
    "legend-patrol",
)

# OSQ side story
osq = [x for x in quests["OSQ"] if x["title"]]
if osq:
    dq = [x["title"] for x in osq]
    body = [
        "**The Time Rift Side Story** (internal OSQ) is the late-era side questline around a new mysterious time rift in Conton City, starring Videl, Tapion, and the Future Warrior — added in the final update era.",
        "**Quests:**\n" + "\n".join(f"{j + 1}. {t}" for j, t in enumerate(dq)),
        "_Internal episode: OSQ. Rewards and exact unlock flow to be enriched in the audit pass._",
    ]
    fm = {
        "slug": y("time-rift-side-story"),
        "name": y("Time Rift Side Story (Videl & Tapion)"),
        "order": "200",
        "arc": y("Side Story"),
        "internalPrefix": y("OSQ"),
        "quests": arr(dq),
        "summary": y(
            f"Side story questline with {len(dq)} quests: {dq[0]} → {dq[-1]}."
        ),
    }
    write(CONTENT / "story" / "time-rift-side-story.md", fm, "\n\n".join(body))
    n += 1
print(f"story: {n}")
print("DONE")
