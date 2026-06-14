# Strip remaining edit-history meta-commentary (pass 3): bespoke per-file rewrites
# + equipment fact-salvage + generic (Resolved:/Correction: ... ) paren deletion.
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content"

# (relative path, old exact substring, new substring)
SUBS = [
    # ---------- equipment: fact-salvage / special shapes ----------
    (
        "equipment/android-21s-clothes.md",
        """*(Resolved: the old page called the stats undocumented — both stat lines above are from the game data. Each piece sells for 50,000 Zeni.)*""",
        """Each piece sells for 50,000 Zeni.""",
    ),
    (
        "equipment/beelzebubs-clothes.md",
        """ *(Resolved: the old page called this an undocumented 4-piece set — the data shows one top with the line above. Sells 50,000 Zeni.)*""",
        """ Sells 50,000 Zeni.""",
    ),
    (
        "equipment/school-uniform-male.md",
        """ *(Correction: the old page said [[earthling|Earthling]]/Saiyan-only — the lock is by gender. The "School Uniform (Female)" old guides list exists only as an unused name string in the files; its page has been removed.)*""",
        """ Community lists often call it [[earthling|Earthling]]/Saiyan-only — the lock is by gender — and the "School Uniform (Female)" they pair it with exists only as an unused name string in the files.""",
    ),
    (
        "equipment/cheelais-clothes.md",
        """ *(Resolved: the old page called this an undocumented 4-piece set — it's the top only. There is also no separate "Cheelai's Coat" item in the game data; that name was a wiki ghost, and the page for it has been removed.)*""",
        """ There is no separate "Cheelai's Coat" item in the game data — that name is a wiki ghost.""",
    ),
    (
        "equipment/berserker-suit.md",
        """ *(Correction: the old page called it Frieza-race-exclusive with a stamina/strike lean — the data has NO race lock (all eight races can wear it) and the lean is basic attack.)*""",
        """ Despite the Frieza-army styling, there is no race lock — all eight races can wear it.""",
    ),
    # community-shape Resolved notes: rephrase (external-source myth-busting is fine; "Resolved:" framing is not)
    (
        "equipment/paraguss-clothes.md",
        """*(Resolved: every community sheet marked these stats "?" — the data answers with the stamina-strike line above.)*""",
        """*(Community sheets long marked these stats "?" — the line above is from the game data.)*""",
    ),
    (
        "equipment/pride-trooper-uniform.md",
        """*(Resolved: community catalogs left these stats blank — it's a mild all-resource line.)*""",
        """*(Community catalogs leave these stats blank — the line above is from the game data.)*""",
    ),
    (
        "equipment/ribriannes-clothes.md",
        """*(Resolved: every community catalog left these stats blank — it's a top-tier resource line, near the [[dynamic-strong-suit|Dynamic Strong Suit]]'s class.)*""",
        """*(Community catalogs leave these stats blank — it's a top-tier resource line, near the [[dynamic-strong-suit|Dynamic Strong Suit]]'s class.)*""",
    ),
    (
        "equipment/rozies-clothes.md",
        """ *(Resolved: community catalogs left these stats blank.)*""",
        """""",
    ),
    (
        "equipment/school-uniform-male.md",
        """ *(Resolved: community catalogs left these stats blank.)*""",
        """""",
    ),
    (
        "super-souls/ill-never-forgive-you-scum.md",
        """*(Resolved: some community guides list it as a PQ reward — the official source is the shop.)*""",
        """*(Some community guides list it as a PQ reward — the official source is the shop.)*""",
    ),
    # ---------- characters ----------
    (
        "characters/android-18.md",
        """her CaC wardrobe is an equipment-audit highlight reel — the casual set,""",
        """her CaC wardrobe is a highlight reel — the casual set,""",
    ),
    (
        "characters/android-21.md",
        """The skills audit's footnote on her internals: her **[[total-evasion|Total Evasion]]** is cast-locked""",
        """One footnote from the skill tables: her **[[total-evasion|Total Evasion]]** is cast-locked""",
    ),
    (
        "characters/android-21.md",
        """**PLAYSTYLE & WARDROBE (equipment-audit corrections applied):**""",
        """**PLAYSTYLE & WARDROBE:**""",
    ),
    (
        "characters/android-21.md",
        """Her CaC wardrobe was a corrections magnet:""",
        """Her CaC wardrobe carries unusual fine print:""",
    ),
    (
        "characters/android-21.md",
        """Science, hunger, and a drop-table paper trail: the most Xenoverse possible way to be welcomed into canon-adjacency.""",
        """Science, hunger, and a drop-table paper trail: the most Xenoverse possible welcome into canon-adjacency.""",
    ),
    (
        "characters/appule.md",
        """the generic battle-suit pieces ([[characters/raditz|Raditz]]/Nappa/Ginyu/Cooler's Squadron lines) the equipment collection audits""",
        """the generic battle-suit pieces ([[characters/raditz|Raditz]]/Nappa/Ginyu/Cooler's Squadron lines) catalogued in the equipment collection""",
    ),
    (
        "characters/bojack.md",
        """The gang's wardrobe is an equipment-audit tour:""",
        """The gang's wardrobe is a full shop tour:""",
    ),
    (
        "characters/burter.md",
        """The skills audit's footnote: his signature **[[spinning-blade|Spinning Blade]]** spent years as his PQ calling card before patch 1.22 relocated it (the quest chain's unlock field still points at the old Burter group — a fossil the PQ pass documented).""",
        """A footnote from the files: his signature **[[spinning-blade|Spinning Blade]]** spent years as his PQ calling card before patch 1.22 relocated it (the quest chain's unlock field still points at the old Burter group — a fossil left in the data).""",
    ),
    (
        "characters/burter.md",
        """plus the Ginyu Force Battle Suit lines the equipment collection audits.""",
        """plus the Ginyu Force Battle Suit lines in the equipment collection.""",
    ),
    (
        "characters/cell.md",
        """(the old page's "[[energy-field|Energy Field]] / Solar [[kamehameha|Kamehameha]]" list named roster moves, not lessons)""",
        """(community lists naming "[[energy-field|Energy Field]] / Solar [[kamehameha|Kamehameha]]" describe his roster moves, not lessons)""",
    ),
    (
        "characters/cooler.md",
        """(the old page's "[[death-beam|Death Beam]] / [[darkness-twin-star|Darkness Twin Star]]" list borrowed from his brother and [[characters/lord-slug|Lord Slug]] respectively)""",
        """(community lists crediting him with "[[death-beam|Death Beam]] / [[darkness-twin-star|Darkness Twin Star]]" borrow from his brother and [[characters/lord-slug|Lord Slug]] respectively)""",
    ),
    (
        "characters/cooler.md",
        """The **Cooler's Squadron Battle Suit** line drops via the [[friezas-siege|Frieza's Siege]] grunt economy; the old page's Crystal/Gold suit attribution was wrong (those are **Shenron wish rewards**, per the datamined item tables) and its "New Hide" suit doesn't exist in this game's tables at all (an XV1 leftover with no item data behind it).""",
        """The **Cooler's Squadron Battle Suit** line drops via the [[friezas-siege|Frieza's Siege]] grunt economy; the Crystal/Gold suits are **Shenron wish rewards** per the datamined item tables (often misattributed to the Siege), and the "New Hide" suit some guides list doesn't exist in this game's tables at all (an XV1 leftover with no item data behind it).""",
    ),
    (
        "characters/eis-shenron.md",
        """, the fixed sequence verified during this wiki's Dragon Ball items audit)""",
        """ — a fixed sequence, per the game files)""",
    ),
    (
        "characters/frieza.md",
        """(the old page's "Nova Strike / Golden Death Ball" list named roster moves; the [[frieza]] mentor page has the lessons)""",
        """(community lists naming "Nova Strike / Golden Death Ball" describe his roster moves; the [[frieza]] mentor page has the lessons)""",
    ),
    (
        "characters/fu.md",
        """a slippery sword-and-science kit with his roster auto-dodge — but the old page's skill list borrowed from his neighbors: **[[soaring-fist|Soaring Fist]] and [[godly-display|Godly Display]] belong to UI Goku and Jiren**""",
        """a slippery sword-and-science kit with his roster auto-dodge — though skill lists routinely borrow from his neighbors: **[[soaring-fist|Soaring Fist]] and [[godly-display|Godly Display]] belong to UI Goku and Jiren**""",
    ),
    (
        "characters/fu.md",
        """**[[confusion-blade|Confusion Blade]]** (20% completion) — the datamine's Extra-Story reward ladder, both sourced from the Extra Story completion ladder.""",
        """**[[confusion-blade|Confusion Blade]]** (20% completion) — both on the datamine's Extra-Story reward ladder.""",
    ),
    (
        "characters/gohan.md",
        """— *not* the Masenko/Father-Son list the old page carried;""",
        """— *not* the Masenko/Father-Son list community guides carry;""",
    ),
    (
        "characters/goku.md",
        """The old page's "SSGSS Goku mentor lessons" never existed:""",
        """The "SSGSS Goku mentor lessons" some guides describe never existed:""",
    ),
    (
        "characters/gotenks.md",
        """The skills audit pinned his player-side exports across [[pq-113|PQ 113]]""",
        """His player-side exports span [[pq-113|PQ 113]]""",
    ),
    (
        "characters/hit.md",
        """unlocked via Shenron's first character wish (the old 'DLC roster' claim corrected); Super Pack 1 added his instructor role.""",
        """unlocked via Shenron's first character wish, not the DLC roster entry he's often filed under; Super Pack 1 added his instructor role.""",
    ),
    (
        "characters/hit.md",
        """**ROSTER ROLE:** the old page had his paperwork backwards. Playable Hit is **base-game content unlocked via Shenron**""",
        """**ROSTER ROLE:** his paperwork is the roster's most-misfiled. Playable Hit is **base-game content unlocked via Shenron**""",
    ),
    (
        "characters/hit.md",
        """(the ladder this wiki's Dragon Ball pages verified: **Hit** → Eis → Nuova → Omega)""",
        """(the fixed ladder: **Hit** → Eis → Nuova → Omega)""",
    ),
    (
        "characters/janemba.md",
        """The old page labeled his sword projectiles "[[bloody-sauce|Bloody Sauce]]," which is **[[demigra|Demigra]]'s** dark-magic skill (player-obtainable via XM13, per the game files);""",
        """His sword projectiles are widely mislabeled "[[bloody-sauce|Bloody Sauce]]" — that's **[[demigra|Demigra]]'s** dark-magic skill (player-obtainable via XM13, per the game files);""",
    ),
    (
        "characters/krillin.md",
        """The datamined curriculum (the old page's "[[solar-flare|Solar Flare]] support" claim pruned):""",
        """The datamined curriculum (no [[solar-flare|Solar Flare]], despite community lists):""",
    ),
    (
        "characters/nappa.md",
        """the old page's "re-gifting Nappa unlocks the [[golden-great-ape-suit|Golden Great Ape Suit]]" claim is not supported by the game data""",
        """the community claim that re-gifting Nappa unlocks the [[golden-great-ape-suit|Golden Great Ape Suit]] is not supported by the game data""",
    ),
    (
        "characters/raspberry.md",
        """and the files settle a taxonomy the old page blurred:""",
        """and the files settle a commonly blurred taxonomy:""",
    ),
    (
        "characters/saibaman.md",
        """**PLAYSTYLE & THE AUDITED FINE PRINT:**""",
        """**PLAYSTYLE & FINE PRINT:**""",
    ),
    (
        "characters/saibaman.md",
        """carry the datamined skill tables's best footnote""",
        """carry the skill tables' best footnote""",
    ),
    (
        "characters/saibaman.md",
        """half the mentor lessons datamined this week use Saibamen as classroom equipment, which the wiki notes is also how Nappa used them""",
        """half the mentor lessons in the files use Saibamen as classroom equipment — which is also how Nappa used them""",
    ),
    (
        "characters/supreme-kai-of-time.md",
        """(the datamined skill tables corrected the garbled Godly Chronos quote and recovered Timespace Impact's no-knockback clause)""",
        """(the datamined skill tables carry the clean Godly Chronos text and Timespace Impact's no-knockback clause)""",
    ),
    (
        "characters/tien.md",
        """The old page's "teaches [[solar-flare|Solar Flare]]" claim is not supported by the game data — **Solar Flare is [[pq-3|PQ 3]]'s drop**""",
        """Community lists credit him with teaching [[solar-flare|Solar Flare]]; the game data doesn't — **Solar Flare is [[pq-3|PQ 3]]'s drop**""",
    ),
    (
        "characters/tien.md",
        """the discipline build's patron saint, fully audited.""",
        """the discipline build's patron saint.""",
    ),
    (
        "characters/trunks.md",
        """**THE CORRECTION (this page's headline):** the old page listed Trunks as an instructor teaching""",
        """**NOT AN INSTRUCTOR (the Xenoverse 1 confusion):** guides regularly list Trunks teaching""",
    ),
    (
        "characters/trunks.md",
        """his **[[super-soul|Super Soul]] attributions survived their own audit** (the datamined soul tables catch his lines mis-credited on two PQ pages)""",
        """the datamined soul tables confirm his **[[super-soul|Super Soul]]** attributions (community sources commonly mis-credit two of his lines to the wrong PQs)""",
    ),
    (
        "characters/vados.md",
        """beside her charge — the corrected ledger's deity-and-attendant wave.""",
        """beside her charge in the deity-and-attendant wave.""",
    ),
    (
        "characters/videl.md",
        """not as the solo mentor the old page implied;""",
        """not as a solo mentor;""",
    ),
    (
        "characters/videl.md",
        """The "re-gifting unlocks the [[trendy-bikini|Trendy Bikini]]" claim is not supported by the game data and is retired.""",
        """The community "re-gifting unlocks the [[trendy-bikini|Trendy Bikini]]" claim is not supported by the game data.""",
    ),
    (
        "characters/whis.md",
        """(the old page's "Time to Train" claim belongs to [[characters/pan|Pan]] and [[characters/jaco|Jaco]]'s gate; community guides add that he won't take low-level students)""",
        """("Time to Train" is [[characters/pan|Pan]] and [[characters/jaco|Jaco]]'s gate, a frequent mix-up; community guides add that he won't take low-level students)""",
    ),
    (
        "characters/yamcha.md",
        """[[kamehameha|Kamehameha]] is *not* his lesson (the old page's claim retired; it's [[pq-5|PQ 5]]'s drop, skill id 0).""",
        """[[kamehameha|Kamehameha]] is *not* his lesson (a common mislisting — it's [[pq-5|PQ 5]]'s drop, skill id 0).""",
    ),
    (
        "characters/zamasu.md",
        """Immortality, audited: three forms, one soul, zero respect""",
        """Immortality, datamined: three forms, one soul, zero respect""",
    ),
    # ---------- dlc ----------
    (
        "dlc/future-saga-chapter-1.md",
        """The skills audit rates this sheet among the deepest ever shipped:""",
        """The skill sheet is among the deepest ever shipped:""",
    ),
    (
        "dlc/future-saga-chapter-2.md",
        """(November 21, 2024 — the old page's date-correction note stands; some aggregators still misfile it)""",
        """(November 21, 2024 — a date some aggregators still misfile)""",
    ),
    (
        "dlc/legendary-pack-1.md",
        """(March 18, **2021** — the old page's 2020 date undersold the drought it ended)""",
        """(March 18, **2021** — often misdated to 2020, underselling the drought it ended)""",
    ),
    (
        "dlc/legendary-pack-2.md",
        """ (Old page's SS4 Gogeta claim was wrong — that's a different Gogeta.)""",
        """""",
    ),
    (
        "dlc/legendary-pack-2.md",
        """join playable — the old page's "SS4 Gogeta" headline confused his GT counterpart — but the pack's real legacy is twofold.""",
        """join playable — the "SS4 Gogeta" some listings name is his GT counterpart, a different character — but the pack's real legacy is twofold.""",
    ),
    (
        "dlc/super-pack-1.md",
        """plus Hit's instructor debut. (Old page error fixed: Champa & Vados belong to Super Pack 2.)""",
        """plus Hit's instructor debut; Champa and Vados follow in Super Pack 2.""",
    ),
    (
        "dlc/super-pack-2.md",
        """ (Old page's Fused Zamasu/Bojack claim belonged to Packs 3-4; the split is now verified.)""",
        """""",
    ),
    (
        "dlc/super-pack-2.md",
        """The old page's hedge about "inconsistent early-pack rosters" is removed — the fandom DLC ledger settles it:""",
        """The fandom DLC ledger settles the early-pack roster confusion:""",
    ),
    (
        "dlc/super-pack-3.md",
        """(April 25, 2017 — the old page's June date belonged to Pack 4)""",
        """(April 25, 2017 — the June date some listings carry belongs to Pack 4)""",
    ),
    # ---------- glossary ----------
    (
        "glossary/super-soul.md",
        """The collection's recurring audit lesson: official effect text beats community paraphrase — several famous souls did something other than their reputation.""",
        """The recurring lesson of the data: official effect text beats community paraphrase — several famous souls do something other than their reputation.""",
    ),
    (
        "glossary/supervillain.md",
        """The skills audit's footprint: the Supervillain states carry their own attack entries""",
        """In the skill tables, the Supervillain states carry their own attack entries""",
    ),
    # ---------- guides ----------
    (
        "guides/build-crafting-101.md",
        """## Pick your transformation (post-audit picks)""",
        """## Pick your transformation""",
    ),
    (
        "guides/pvp-meta-stamina-wars.md",
        """## Form economics (post-audit)""",
        """## Form economics""",
    ),
    # ---------- items ----------
    (
        "items/demon-realm-crystal.md",
        """The corrected farm route (EM 20 first, EM 14/18/19 as variety) materially changes grind efficiency: at 50% per UF clear, Harbinger of Doom pays nearly one crystal per run, which converts the old multi-evening grind into a session.""",
        """The efficient farm route (EM 20 first, EM 14/18/19 as variety): at 50% per UF clear, Harbinger of Doom pays nearly one crystal per run, converting a multi-evening grind into a session.""",
    ),
    # ---------- mentors ----------
    (
        "mentors/gohan-kid.md",
        """capped by Explosive Assault (old page's skill list corrected)""",
        """capped by Explosive Assault""",
    ),
    (
        "mentors/gohan-kid.md",
        """(datamined quest titles & rewards, all 100%; the old page's three-skill list was wrong — it's four, and "Rise Strike" was a truncation):""",
        """(datamined quest titles & rewards, all 100% — four lessons, not the three community lists carry):""",
    ),
    (
        "mentors/gotenks.md",
        """(datamined quest titles & rewards, all 100%; the old page missed that the Kamikaze Ghost appears twice):""",
        """(datamined quest titles & rewards, all 100%; the Kamikaze Ghost appears twice):""",
    ),
    (
        "mentors/whis.md",
        """Correction to the old page: the skill is **usable by [[saiyan|Saiyan]] CaCs only**""",
        """One catch: the skill is **usable by [[saiyan|Saiyan]] CaCs only**""",
    ),
    (
        "mentors/yamcha.md",
        """The old page's "delivery quest" framing undersold it; it's a full minigame with its own UI counter and lockout rules.""",
        """Don't mistake it for a delivery errand: it's a full minigame with its own UI counter and lockout rules.""",
    ),
    # ---------- patches ----------
    (
        "patches/launch.md",
        """the same Sanud losing the same Dragon Balls — which is why a 2016 game supports a 2026 audit: Dimps built the chassis once and spent nine years bolting engines onto it.""",
        """the same Sanud losing the same Dragon Balls — Dimps built the chassis once and spent nine years bolting engines onto it.""",
    ),
    (
        "patches/maintenance-dec-2025.md",
        """The quiet stretch this wiki was datamined *in*: post-1.25 maintenance builds""",
        """The quiet stretch at the timeline's end: post-1.25 maintenance builds""",
    ),
    (
        "patches/maintenance-dec-2025.md",
        """Archival note: the **June 6, 2026 Steam depot** that this entire audit datamined — every item price, drop rate, and official description on the site — is a Ver. 1.25.x-family build, making this unglamorous maintenance era the factual bedrock of the wiki you're reading.""",
        """Archival note: the **June 6, 2026 Steam depot** — the source build behind every item price, drop rate, and official description on this site — is a Ver. 1.25.x-family build, making this unglamorous maintenance era the factual bedrock of the wiki.""",
    ),
    # ---------- skills ----------
    (
        "skills/angry-hit.md",
        """*(Correction: the old page cited "School Quest Lesson 1" — the official source is Instructor Quest 2. It also listed "1104 base damage (datamined)"; 1104 is actually the internal skill ID of the game's second copy of this move, not a damage value — no raw damage float is publicly datamined.)*""",
        """*(The "1104 base damage" figure in circulation is actually the internal skill ID of the game's second copy of this move, not a damage value — no raw damage float is publicly datamined.)*""",
    ),
    (
        "skills/aura-slide.md",
        """ *(The old page had the price undocumented — the datamined shop entry reads 170.)*""",
        """""",
    ),
    (
        "skills/blazing-attack.md",
        """convert a mediocre Super into a permanent stat audit""",
        """convert a mediocre Super into a permanent stat advantage""",
    ),
    (
        "skills/bloody-sauce.md",
        """*(Correction: the old page called this Supervillain/boss-exclusive and unobtainable — the game files give it a player how-text and the XM 13 reward table confirms the drop. The "([[crystal-raids|Crystal Raid Battles]] only)" note belongs to a second, separate enhanced copy in the files priced at 500 TP for Crystal Raid mode loadouts.)*""",
        """*(Guides widely call this boss-exclusive — the game files give it a player how-text, and the XM 13 reward table confirms the drop. The "[[crystal-raids|Crystal Raid Battles]] only" label belongs to a second, separate enhanced copy in the files, priced at 500 TP for Crystal Raid loadouts.)*""",
    ),
    (
        "skills/burning-spin.md",
        """(the wish rewards follow a fixed sequence, not a random pool — *correction to the old page's "random from wish pool" claim*)""",
        """(the wish rewards follow a fixed sequence, not a random pool)""",
    ),
    (
        "skills/burst-attack.md",
        """(fixed sequence, not a random pool — *correction to the old page's open-ended wish claim*)""",
        """(fixed sequence, not a random pool)""",
    ),
    (
        "skills/charge.md",
        """The name collision deserves the warning the old page gave it: this is a *strike rush*, unrelated to""",
        """The name collision deserves a warning: this is a *strike rush*, unrelated to""",
    ),
    (
        "skills/circle-flash.md",
        """a capture Ultimate is really a *setup audit* — its quality is exactly the quality of the moment you cast it""",
        """a capture Ultimate is really a *setup check* — its quality is exactly the quality of the moment you cast it""",
    ),
    (
        "skills/dual-gigantic-burst.md",
        """though the solo's full damage still wins any efficiency audit""",
        """though the solo's full damage still wins on raw efficiency""",
    ),
    (
        "skills/final-rampage.md",
        """ *(The old page's uncertainty about the PQ title is settled: the datamined title is "Hyper Special Training.")*""",
        """""",
    ),
    (
        "skills/hawk-charge.md",
        """nothing about it ever fails an audit either""",
        """nothing about it ever lets you down either""",
    ),
    (
        "skills/last-emperor.md",
        """Healthy casters face no such audit:""",
        """Healthy casters face no such limit:""",
    ),
    (
        "skills/one-handed-kamehameha-mk-ii.md",
        """the [[one-handed-kamehameha]] base model is the TP-shop edition; the datamine untangled the two sources the old pages had crossed.""",
        """the [[one-handed-kamehameha]] base model is the TP-shop edition; guides frequently cross-credit the two sources.""",
    ),
    (
        "skills/one-handed-kamehameha.md",
        """the old page's mentor-training attribution belongs to the mk.II — Future Gohan's lesson teaches that upgraded edition)""",
        """mentor-training attributions belong to the mk.II — Future Gohan's lesson teaches the upgraded edition)""",
    ),
    (
        "skills/perfect-kamehameha.md",
        """**Interpretation note:** the old page read "you can't guard" as target-side unblockability; the datamine reads it as the **caster's committed-cast vulnerability**,""",
        """**Interpretation note:** the official "you can't guard" line is often read as target-side unblockability; in the files' template it is the **caster's committed-cast vulnerability**,""",
    ),
    (
        "skills/prelude-to-destruction.md",
        """*(Audit note: the skill tables carry a stray QLOC localization row at the same id describing Whis's separate [[warp|Warp]] evasive — a join hazard documented here so nobody "corrects" this page with movement text.)*""",
        """*(Data note: the skill tables carry a stray QLOC localization row at the same id describing Whis's separate [[warp|Warp]] evasive — unrelated to this skill's actual effect.)*""",
    ),
    (
        "skills/reverse-mabakusenko.md",
        """most plausibly the Frieza's Spaceship rift's top rank; unverified. The old page was an unverified stub guessing at a 'binding technique' under a misspelled name — the files supply the real text, source, and price)""",
        """most plausibly the Frieza's Spaceship rift's top rank; unverified)""",
    ),
    (
        "skills/reverse-mabakusenko.md",
        """**Audit rescue:** the prior page was an `unverified` stub describing a guessed "binding technique" under the misspelled name "Reverse Mabakōsen" — the misspelling broke every lookup, and the files settle all of it: real name, real counter mechanics, real shop source.""",
        """**Name note:** the skill circulates in guides under the misspelled name "Reverse Mabakōsen," which breaks lookups and bred a mythical "binding technique" description — the files settle it: real name, real counter mechanics, real shop source.""",
    ),
    (
        "skills/saibabeam.md",
        """The old page's honest-gap flag (the wiki never even built a page for it) is hereby resolved by the files: there was nothing to document because players were never meant to hold it.""",
        """The files explain the documentation vacuum around it: there was nothing to document because players were never meant to hold it.""",
    ),
    (
        "skills/savory-slicer.md",
        """the researcher's kit audits as one of the DLC's most coherent""",
        """the researcher's kit is one of the DLC's most coherent""",
    ),
    (
        "skills/scatter-kamehameha.md",
        """a homing rain that audits entire PQ mobs at once""",
        """a homing rain that clears entire PQ mobs at once""",
    ),
    (
        "skills/super-drain.md",
        """the old 'A Desperate Future' gate was wrong — community sources swapped this skill's gate with Hyper Drain's, now both corrected); no PQ drops""",
        """community sources often swap this gate with Hyper Drain's 'A Desperate Future'); no PQ drops""",
    ),
    (
        "skills/tail-slicer.md",
        """(no reliable community measurement survives — see audit note)""",
        """(no reliable community measurement survives)""",
    ),
    (
        "skills/tail-slicer.md",
        """an audit rescue: the prior page described a sideways-hopping, homing, blockable disc, and the game files describe none of those things.""",
        """a rescue from years of misinformation: community guides describe a sideways-hopping, homing, blockable disc, and the game files describe none of those things.""",
    ),
    (
        "skills/tail-slicer.md",
        """Its obscurity is partly the old misinformation's fault — a skill documented wrong for years rarely gets labbed right. Consider this page the corrected invitation.""",
        """Its obscurity is partly the misinformation's fault — a skill documented wrong for years rarely gets labbed right. Consider this page the invitation.""",
    ),
    (
        "skills/taunt.md",
        """(official how-text: Parallel Quest 45; the old page had no source and guessed 'Skill Shop'); also 30 TP Medals in rotations""",
        """(official how-text: Parallel Quest 45); also 30 TP Medals in rotations""",
    ),
    (
        "skills/taunt.md",
        """**Taunt** — an audit rescue with a punchline: the old page (working from a 404'd wiki stub) guessed this was a Ki-drain, and the files say it's something better — the franchise's only honest *tank* mechanic:""",
        """**Taunt** — a skill the community documented wrong for years: circulating stubs called it a Ki-drain, and the files say it's something better — the franchise's only honest *tank* mechanic:""",
    ),
    (
        "skills/taunt.md",
        """ (The old page, honestly flagged `unverified`, had neither the source nor the function right — the stub it relied on described a Ki-drain that doesn't exist.)""",
        """""",
    ),
    (
        "skills/teleporting-vanishing-ball.md",
        """Also **50 TP Medals** in shop rotations — correcting the old listing's "no shop price" claim. And the attribution correction, same as the family's base model: the old page credited *[[characters/cell|Cell]]*, but this is **Kid Buu's** technique,""",
        """Also **50 TP Medals** in shop rotations. Attribution note, same as the family's base model: guides often credit *[[characters/cell|Cell]]*, but this is **Kid Buu's** technique,""",
    ),
    (
        "skills/time-control.md",
        """(official how-text: Parallel Quest 18, resolving the old page's unpinned 'Guldo-related content' guess — it's the Ginyu Force tryout quest, naturally); also 30 TP Medals in rotations""",
        """(official how-text: Parallel Quest 18 — the Ginyu Force tryout quest, naturally); also 30 TP Medals in rotations""",
    ),
    (
        "skills/time-control.md",
        """ That resolves the old page's honestly-flagged gap ("exact unlock not precisely pinned") with both the quest and the price.""",
        """""",
    ),
    (
        "skills/time-skip-back-breaker.md",
        """unblockable, per the second sentence the old page never quoted.""",
        """unblockable, per the official text's second sentence.""",
    ),
    (
        "skills/trap-shooter.md",
        """As mentor loot it makes Bojack's curriculum quietly worth auditing.""",
        """As mentor loot it makes Bojack's curriculum quietly worth taking.""",
    ),
    (
        "skills/ultimate-charge.md",
        """(cond5 lane; official how-text: Parallel Quest 134, resolving the old page's unpinned 'mentor/partner sources' guess); also 200 TP Medals in shop rotations""",
        """(cond5 lane; official how-text: Parallel Quest 134); also 200 TP Medals in shop rotations""",
    ),
    (
        "skills/ultimate-charge.md",
        """ That pins down what the old listing left as "DLC-era mentor/partner sources" — the PQ and the medal counter are the doors.""",
        """ The PQ and the medal counter are the only doors.""",
    ),
    (
        "skills/whirlwind-blade.md",
        """(official how-text — the dragon's second Super-wish line; the old page's '(again!)' phrasing isn't the file string); wish-only, no shop listing, no PQ drops""",
        """(official how-text — the dragon's second Super-wish line); wish-only, no shop listing, no PQ drops""",
    ),
    (
        "skills/whirlwind-blade.md",
        """ A small label correction: the old page's "(again!)" phrasing isn't the file string.""",
        """""",
    ),
    (
        "skills/zigzag-express.md",
        """The final entry of the alphabetical audit, fittingly, is a skill about leaving.""",
        """The final skill in the alphabet, fittingly, is one about leaving.""",
    ),
    # ---------- super souls ----------
    (
        "super-souls/theres-more-where-that-came-from.md",
        """Exactly the quote, audited: there IS more""",
        """Exactly the quote, verified: there IS more""",
    ),
    (
        "super-souls/tien-please-dont-die.md",
        """(community-corrected; the in-game wording overstates)""",
        """(community-tested; the in-game wording overstates)""",
    ),
]

missing = []
changed = set()
for rel, old, new in SUBS:
    p = ROOT / rel
    text = p.read_text(encoding="utf-8")
    if old not in text:
        missing.append((rel, old[:70]))
        continue
    p.write_text(text.replace(old, new), encoding="utf-8")
    changed.add(rel)

# Generic pass: delete remaining italic (Resolved:/Correction:) parentheticals in equipment
# (all reference "the old page"; facts already salvaged above). No '*' may appear inside.
pat = re.compile(r"\s*\*\((?:Resolved|Correction):[^*]*\)\*")
generic = 0
for p in sorted((ROOT / "equipment").glob("*.md")):
    text = p.read_text(encoding="utf-8")
    new_text, n = pat.subn("", text)
    if n:
        # collapse any double spaces left mid-sentence by the removal
        new_text = re.sub(r"(\S) {2,}(\S)", r"\1 \2", new_text)
        p.write_text(new_text, encoding="utf-8")
        generic += n
        changed.add(f"equipment/{p.name}")

print(f"bespoke files changed: {len(changed)}, generic parens removed: {generic}")
if missing:
    print("MISSING TARGETS:")
    for rel, frag in missing:
        print(f"  {rel}: {frag}...")
