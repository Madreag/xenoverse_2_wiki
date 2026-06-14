---
slug: male-majin-progression
title: "Male Majin Progression: The Immortal Build, Start to Finish"
category: progression
summary: "The complete Male Majin walkthrough — creation choices, stage-by-stage stat allocation, every skill with its exact source, the Purification questline, the 6★ QQ Bang project, and the endgame farming loops the tank was born for."
asOfVersion: "final update (June 2026)"
lastVerified: "2026-06-11"
confidence: community
sources:
  - "DBXV2 game files (cus/idb/msg/quest tables, 2026-06-06 Steam depot — prices, drops, and gates cited from the linked pages)"
  - "https://steamcommunity.com/sharedfiles/filedetails/?id=790853823"
  - "https://gamefaqs.gamespot.com/boards/190457-dragon-ball-xenoverse-2/74603422"
  - "https://dragonball.fandom.com/f/p/4400000000000228082"
---
<nav class="toc">
<span class="toc-title">On this page</span>
<a href="#the-build-at-a-glance">At a glance</a>
<a href="#why-male-majin">Why Male Majin</a>
<a href="#the-stamina-rule">The stamina rule</a>
<a href="#character-creation">Creation</a>
<a href="#stage-1-the-first-session">Stage 1: First session</a>
<a href="#stage-2-saiyan-to-namek-sagas">Stage 2: Early sagas</a>
<a href="#stage-3-buu-s-house-and-purification">Stage 3: Purification</a>
<a href="#stage-4-androids-to-the-finale">Stage 4: Late story</a>
<a href="#attribute-points-where-they-go">Attributes</a>
<a href="#the-qq-bang-project">QQ Bang project</a>
<a href="#skill-acquisition-ladder">Skill ladder</a>
<a href="#the-final-loadout">Final loadout</a>
<a href="#super-soul-ladder">Super Souls</a>
<a href="#purification-mastery">Purification mastery</a>
<a href="#the-meditation-lock">The Meditation lock</a>
<a href="#endgame-farming-loops">Endgame loops</a>
<a href="#pvp-notes">PvP notes</a>
<a href="#common-mistakes">Common mistakes</a>
<a href="#the-checklist">Checklist</a>
</nav>

This is the worked example of the [[progression-roadmap|Progression Roadmap]]: one race, one archetype, every step. The destination is the community's famous **immortal Male Majin** — the game's highest HP pool wearing a −25% damage shield, refilled by [[quick-sleep|Quick Sleep]], funded by [[vanishing-ball|Vanishing Ball]] loops, and finished as the one character in the game that raid bosses simply cannot remove from the field.

## The build at a glance

| Slot | Final answer | Source |
|---|---|---|
| Race / gender | **Male [[majin|Majin]]** | — |
| Body | Max height, minimum weight (community-tested: +3% Ki Blast) | creation screen |
| Attributes | Health ~20 · Ki 2 · **Stamina max** · Basic 0 · Strike 0 · **Ki Blast max** | see [below](#attribute-points-where-they-go) |
| [[qq-bang|QQ Bang]] | **[[immortal-majin|Immortal Majin 6★]]** (+5 HP/Ki/Stm/Blast, −5 Basic/Strike) | [[beerus-clothes|Beerus's Clothes]] + Majin's Heart Clothes + [[super-mix-capsule-z|Super Mix Capsule Z]] |
| Awoken | **[[purification|Purification]]** | [[buus-house|Buu's House]] rift — "Majin Awakening!" |
| Core super | **[[vanishing-ball|Vanishing Ball]]** | [[pq-58|PQ 58]], 25% UF (or 30 TP) |
| Sustain | **[[quick-sleep|Quick Sleep]]** | Skill Shop after the finale, 12,000 z |
| [[super-soul|Super Soul]] | **[[im-neither-kami-nor-piccolo|"I'm neither Kami nor Piccolo..."]]** | [[pq-30|PQ 30]], 50% UF |
| Job description | Outlive everything, melt it with ki spheres | — |

## Why Male Majin

Male Majin is the game's defensive outlier, and the datamined base stats say it plainly — the highest HP of all eight race/gender combinations:

<div class="chart">
<span class="chart-title">Base HP by race/gender (Lv 80, tallest, 0 attributes)</span>
<div class="bar"><span class="bar-label"><a href="/races/majin">Male Majin</a></span><span class="bar-track"><span class="bar-fill good" style="width:100%"></span></span><span class="bar-val">21,457</span></div>
<div class="bar"><span class="bar-label"><a href="/races/namekian">Namekian</a></span><span class="bar-track"><span class="bar-fill" style="width:99%"></span></span><span class="bar-val">21,331</span></div>
<div class="bar"><span class="bar-label"><a href="/races/earthling">Earthling (M/F)</a></span><span class="bar-track"><span class="bar-fill" style="width:94%"></span></span><span class="bar-val">20,156</span></div>
<div class="bar"><span class="bar-label"><a href="/races/saiyan">Male Saiyan</a></span><span class="bar-track"><span class="bar-fill" style="width:89%"></span></span><span class="bar-val">19,181</span></div>
<div class="bar"><span class="bar-label">F. Saiyan / Frieza / F. Majin</span><span class="bar-track"><span class="bar-fill" style="width:88%"></span></span><span class="bar-val">18,856</span></div>
</div>

On top of that pool sits the racial passive: **−25% damage taken while Stamina is above the threshold** (the exact threshold is the community's longest-running measurement dispute — "above 2 bars" per the Archmage datamine and GameFAQs testing, "~30% of max" per Fandom; both camps agree on the −25%). The [[majin]] page carries the full evidence.

The bill comes in two lines. First, all four damage modifiers are a flat **7.125** — the low tier — so your damage comes from attribute investment, the QQ Bang, and Purification, not the chassis. Second, you are **the slowest character in the game**:

<div class="chart">
<span class="chart-title">Ground speed by race/gender (datamined movement values)</span>
<div class="bar"><span class="bar-label">Female Majin</span><span class="bar-track"><span class="bar-fill" style="width:100%"></span></span><span class="bar-val">1.02</span></div>
<div class="bar"><span class="bar-label">Male Saiyan</span><span class="bar-track"><span class="bar-fill" style="width:84%"></span></span><span class="bar-val">0.86</span></div>
<div class="bar"><span class="bar-label">F. Saiyan / F. Earthling</span><span class="bar-track"><span class="bar-fill" style="width:80%"></span></span><span class="bar-val">0.82</span></div>
<div class="bar"><span class="bar-label">Male Earthling</span><span class="bar-track"><span class="bar-fill" style="width:76%"></span></span><span class="bar-val">0.78</span></div>
<div class="bar"><span class="bar-label">Namekian / Frieza (ground)</span><span class="bar-track"><span class="bar-fill" style="width:72%"></span></span><span class="bar-val">~0.74</span></div>
<div class="bar"><span class="bar-label">Male Majin</span><span class="bar-track"><span class="bar-fill danger" style="width:65%"></span></span><span class="bar-val">0.66</span></div>
</div>

The build philosophy follows directly: you are not going to chase anything. Raids, Expert Mission bosses, and PQ mobs come to *you*, and the kit below is built so that being reached is their mistake.

## The stamina rule

<div class="callout warn">
<span class="callout-label">The one rule that is the whole build</span>
The −25% shield <strong>inverts</strong> below the stamina threshold: testing puts the penalty between <strong>+50% and +100% extra damage taken</strong> (magnitude disputed, existence universal). A <a href="/glossary#stamina-break">stamina break</a> on this build is not an inconvenience — it is the only way you die. Every choice below exists to keep the bar high.
</div>

Practical consequences, before you've bought a single skill:

- **Spend Ki, hoard [[stamina|Stamina]].** Vanish when it saves a combo's worth of HP, not reflexively.
- **Never hold block under pressure** — guard chip drains stamina toward the inversion. Armor through hits or reposition instead.
- **Avoid stamina-spending skills** unless the payoff is decisive. (This is why [[krillin|Krillin]]'s famous [[rise-to-action|Rise to Action]] — stamina→Ki conversion — is an anti-pick on this one build.)
- Your racial **stamina recovery is slow** (the shared Majin tax) — which is exactly what [[purification|Purification]]'s never-interrupted regen later repairs.

## Character creation

| Choice | Pick | Why |
|---|---|---|
| Gender | Male | The HP pool and the damage-reduction passive — Female Majin is a different (PvP-strike) archetype entirely |
| Height | **Tallest** | Taller = more HP (community-tested, stable across patches); you weren't going to be fast anyway |
| Weight | **Thinnest** | Thin = +ki blast lean (~+3% per community measurement); your damage lane is Ki Blast Supers |

Name him something patient. He'll be standing in a lot of boss attacks on purpose.

## Stage 1: The first session

Story: Prologue through [[raditz-s-attack-the-saiyan-threat|Raditz's Attack]]. Three errands matter beyond the plot:

1. **Mentor on, immediately.** The four starters open with "Make Way, Rookie Time Patroller Here!" — take [[piccolo|Piccolo]] or [[krillin|Krillin]] for the lessons, but the *plan* is [[nappa|Nappa]] (opens with "Careful Vegeta! - Dodoria in Pursuit"): his **Lesson 1 pays [[bomber-dx|Bomber DX]]** — ~15% damage for one bar, eats rival ki blasts mid-flight, and remains a top raid super at endgame. Skip Krillin's Rise to Action for the reason above.
2. **First shop run** (stock opens with Raditz's Attack): [[turn-retreat|Turn Retreat]] (1,200 z) for mobility on the game's slowest legs, and a look at the [[buu-gi|Buu-gi]] — the 2★ version is cheap Majin cosplay; gear stats stop mattering later anyway.
3. **Start the Advancement Tests** at the Patroller Academy when available — Test 1 pays [[energy-charge|Energy Charge]], the ladder ends in two of this build's permanent tools ([[maximum-charge|Maximum Charge]] at 5, [[potential-unleashed]] at 6).

<div class="callout tip">
<span class="callout-label">From the first PQ onward</span>
Chase <a href="/glossary#ultimate-finish">Ultimate Finishes</a>, always. Every key drop below — the souls, Vanishing Ball, the capsules — sits on a UF slot. The habit is the build.
</div>

## Stage 2: Saiyan to Namek sagas

Push story through [[ruckus-on-planet-namek|Ruckus on Planet Namek]] and [[the-ginyu-force-strikes|The Ginyu Force Strikes]]. Alongside:

| Pickup | Where | Why now |
|---|---|---|
| [[solar-flare|Solar Flare]] | [[pq-3|PQ 3]] — 50% on a normal slot | First stun; sets up early damage (frontal only — official clause) |
| [[bomber-dx|Bomber DX]] | [[nappa|Nappa]] Lesson 1 | The early-game carry super |
| [[super-afterimage|Super Afterimage]] | Skill Shop after Ginyu Force Strikes, 4,500 z | An elite evasive for pocket change |
| [[im-neither-kami-nor-piccolo|"I'm neither Kami nor Piccolo..."]] | [[pq-30|PQ 30]] — **50% on UF** | **The build's soul.** +10% ki blasts always, and **health auto-recovery while stamina is maxed** — on a build whose doctrine is "stamina stays full," that second line is permanent passive healing (~0.6% max HP/sec, community-measured) |

Feed your **time rifts** between quests — all five, but especially [[gurus-house|Guru's House]] (the level-cap quests live here: 80→85→90→95) and [[buus-house|Buu's House]], where the next stage happens.

## Stage 3: Buu's House and Purification

The racial capstone. The [[buus-house|Majin Buu's House]] time rift runs on food: **feed [[buu|Majin Buu]]** (see [[pudding]]) and he produces family members — each can be fought or fed for rewards, and **feeding milestones pay out Dragon Balls**, making this rift a Dragon Ball income stream you should be working from the moment it opens. For Majin avatars the family line ends in the **"Majin Awakening!" Awoken Skill Quest**, which grants **[[purification|Purification]]** (Majin CaCs only — datamined MAM/MAF).

What you just unlocked, per the DemonBoy/TheRechow datamined tables:

<div class="chart">
<span class="chart-title">Purification — stat package (300 Ki to activate)</span>
<div class="bar"><span class="bar-label">Basic attacks</span><span class="bar-track"><span class="bar-fill good" style="width:80%"></span></span><span class="bar-val">+20%</span></div>
<div class="bar"><span class="bar-label">Strike &amp; Ki skills</span><span class="bar-track"><span class="bar-fill good" style="width:60%"></span></span><span class="bar-val">+15%</span></div>
<div class="bar"><span class="bar-label">Movement speed</span><span class="bar-track"><span class="bar-fill good" style="width:40%"></span></span><span class="bar-val">~+10%</span></div>
<div class="bar"><span class="bar-label">Damage TAKEN (all)</span><span class="bar-track"><span class="bar-fill danger" style="width:100%"></span></span><span class="bar-val">+25%</span></div>
</div>

You become [[characters/buu|Kid Buu]] — **your skill loadout is replaced wholesale by his kit** (a feature, not a bug, on this build): [[pearl-flash|Pearl Flash]], a **[[vanishing-ball|Vanishing Ball]] edition that hits ~40% harder than the stock skill**, the i-frame stretch-block, and **[[quick-sleep|Quick Sleep]] upgraded to restore HP, Ki, *and* Stamina**. The headline perk is the **stamina engine**: in Purification, stamina regen is **never interrupted — even by your own attacks** — which quietly deletes the racial slow-recovery tax. Full mechanics on the [[purification]] page; mastery notes [below](#purification-mastery).

## Stage 4: Androids to the finale

Finish the story; these are the stops:

| Saga reached | Pickup | Notes |
|---|---|---|
| [[android-warfare|Android Warfare]] | [[super-drain|Super Drain]] (5,500 z) | Ki theft that funds the sphere habit |
| [[decisive-battle-with-majin-buu|Decisive Battle with Majin Buu]] | **[[go-go-gum|Go-Go Gum]]** (8,000 z), [[dynamic-strong-suit|Dynamic Strong Suit]] (24,000 z/pc) | The ~3-second bind that makes slow characters land everything; the 4★ suit is the build's pre-bang gear (+16 Ki / +16 Stamina per piece) |
| PQ 47 bracket | [[a-monster-no-im-a-devil|"A monster? No, I'm a devil!"]] — [[pq-47|PQ 47]], 50% UF | Full Ki bar at battle start = Purification on frame one |
| PQ 50 | [[explosive-buu-buu-punch|Explosive Buu Buu Punch]] — 30% UF | Majin-locked armored 9-punch rush (~15% for one bar) |
| **PQ 58** | **[[vanishing-ball|Vanishing Ball]]** — 25% UF (or 30 TP Medals) | **The build's main weapon.** ~20% damage over 9 hits per bar — and vs AI it chains off its own knockback |
| PQ 85 | [[zigzag-express|Zigzag Express]] — 26% normal slot | **Male Majin exclusive** (datamined MAM lock): a steerable cross-up charge that solves the corner, the slow race's worst room |
| [[xv2-final-battle-history-restored|Warrior from the Demon World]] (finale) | **[[quick-sleep|Quick Sleep]]** (12,000 z, Majin-only) | Buy it the minute the credits roll |
| Full clear | [[goku|Goku]] mentor; [[majin-buu|Majin Buu]] mentor (Advanced class) | Buu is the racial instructor — the Innocence status kit + [[angry-hit|Angry Hit]] |

## Attribute points: where they go

The pool grows with the cap ladder (full table on the [[progression-roadmap|roadmap]]): **332 points at Lv 80** (launch), **422 at Lv 120** (gift [[characters/whis|Whis]] a tempura), rising until **Lv 180 can max both Ki and Stamina outright**. Allocation priority for this build, at every stage:

| Priority | Stat | Target | Why |
|---|---|---|---|
| 1 | **Stamina** | Max it first | The shield's fuel — every bar is armor (~42 points ≈ 1 bar) |
| 2 | **Ki Blast Supers** | Max second | The only damage stat this build buys — Vanishing Ball scales on it |
| 3 | **Ki** | Small (≈ 2 by endgame — the QQ Bang supplies +2 bars) | Enough to transform comfortably; [[meditation|Meditation]] and Quick Sleep do the rest |
| 4 | **Health** | ~20, late, optional | You start with the game's biggest pool; points here are luxury |
| — | Basic / Strike | **0, forever** | Not your lanes |

The endgame spread the community settled on (and the [[pve-farming-builds]] page documents): **~20 HP / 2 Ki / max Stamina / 0 / 0 / max Ki Blast**, with the [[immortal-majin]] bang topping up Health, Ki, Stamina, and Blast all at once.

## The QQ Bang project

The [[qq-bang|QQ Bang]] replaces all clothing stats — once this lands, gear is cosmetic forever. The target is **[[immortal-majin|Immortal Majin 6★]]**: `+5 Health / +5 Ki / +5 Stamina / −5 Basic / −5 Strike / +5 Blast` — two extra bars of each resource *and* a ki-blast damage bump in one item.

The supply chain, datamined end to end:

1. **[[super-mix-capsule|Super Mix Capsules]]** — PQ 40+ normal finishes (50/25%, rising to 80/40% from [[pq-53|PQ 53]] up). You'll accumulate these passively.
2. **[[demon-realm-crystal|Demon Realm Crystals]]** — **[[harbinger-of-doom|Expert Mission 20]] at 50% per Ultimate Finish** is the real farm (EM 14/18/19 pay 30%; the folklore EM 16/17 route is actually 8%):

<div class="chart">
<span class="chart-title">Demon Realm Crystal drop rate by Expert Mission (UF)</span>
<div class="bar"><span class="bar-label"><a href="/expert-missions/harbinger-of-doom">EM 20 — Harbinger of Doom</a></span><span class="bar-track"><span class="bar-fill good" style="width:100%"></span></span><span class="bar-val">50%</span></div>
<div class="bar"><span class="bar-label">EM 14 / 18 / 19</span><span class="bar-track"><span class="bar-fill" style="width:60%"></span></span><span class="bar-val">30%</span></div>
<div class="bar"><span class="bar-label">EM 15</span><span class="bar-track"><span class="bar-fill" style="width:50%"></span></span><span class="bar-val">25%</span></div>
<div class="bar"><span class="bar-label">EM 13</span><span class="bar-track"><span class="bar-fill" style="width:20%"></span></span><span class="bar-val">10%</span></div>
<div class="bar"><span class="bar-label">EM 16 / 17 (the folklore farm)</span><span class="bar-track"><span class="bar-fill danger" style="width:16%"></span></span><span class="bar-val">8%</span></div>
</div>

3. **[[super-mix-capsule-z|Super Mix Capsule Z]]** — mix the two above, **or skip the chemistry: PQ 114 and PQ 165 drop the Z at 100%**.
4. **Roll** at the Mixing Shop: **[[beerus-clothes|Beerus's Clothes]] + Majin's Heart Clothes + Super Mix Capsule Z**, per the recipe on the [[immortal-majin]] page.

<div class="callout warn">
<span class="callout-label">Rolls are RNG</span>
Perfect ingredients set the odds, not the result. Save before rolling, roll a batch, reload if the spread missed. Budget several Z capsules per project.
</div>

## Skill acquisition ladder

Everything above, plus the optional pieces, in one sortable view:

| Skill | Type | Source (exact) | Build role |
|---|---|---|---|
| [[bomber-dx|Bomber DX]] | Super | [[nappa|Nappa]] Lesson 1 | Early carry; forever raid-legal (all damage on contact) |
| [[vanishing-ball|Vanishing Ball]] | Super | [[pq-58|PQ 58]] 25% UF / 30 TP | **Main weapon** — loop engine |
| [[maximum-charge|Maximum Charge]] | Super | Advancement Test 5 | Refuel between loops (pre-[[meditation|Meditation]]) |
| [[go-go-gum|Go-Go Gum]] | Super | Shop after Decisive Battle, 8,000 z | ~3s bind → free Vanishing Ball / ultimate |
| [[explosive-buu-buu-punch|Explosive Buu Buu Punch]] | Super | [[pq-50|PQ 50]] 30% UF | Majin-locked armor rush — the anti-pressure button |
| [[zigzag-express|Zigzag Express]] | Super | [[pq-85|PQ 85]] 26% normal | **MAM-exclusive** corner escape / cross-up |
| [[quick-sleep|Quick Sleep]] | Super | Shop after the finale, 12,000 z (Majin) | Full sustain — supercharged inside Purification |
| [[meditation|Meditation]] | Super | [[pq-122|PQ 122]] 30% cond. / 200 TP | Ki ceiling to 1,500 + the [Meditation lock](#the-meditation-lock) |
| [[data-input|Data Input]] | Super | [[harbinger-of-doom|EM 20]] UF / 200 TP | 20s idle auto-dodge; the lock's other half |
| [[super-vanishing-ball|Super Vanishing Ball]] | Ultimate | TP Shop, **15 TP** (regular stock) | The budget nuke — cheapest Ultimate on the counter |
| [[candy-beam|Candy Beam]] | Super | [[pq-113|PQ 113]] 25% UF / 200 TP | Hard CC: eats Ultimates, deletes Giant forms |
| [[solar-flare|Solar Flare]] | Super | [[pq-3|PQ 3]] 50% normal | Early stun; ages out, never useless |
| [[super-drain|Super Drain]] | Super | Shop after Android Warfare, 5,500 z | Ki theft option for long fights |

## The final loadout

| Slot | Pick | Alternate |
|---|---|---|
| Super 1 | [[vanishing-ball|Vanishing Ball]] | — |
| Super 2 | [[maximum-charge|Maximum Charge]] | [[meditation|Meditation]] + [[data-input|Data Input]] (once the lock is set up) |
| Super 3 | [[go-go-gum|Go-Go Gum]] | [[explosive-buu-buu-punch|Explosive Buu Buu Punch]] (vs aggressive AI), [[candy-beam|Candy Beam]] (hard CC) |
| Super 4 | [[quick-sleep|Quick Sleep]] | [[zigzag-express|Zigzag Express]] (corner-heavy maps) |
| Ultimate 1 | [[super-vanishing-ball|Super Vanishing Ball]] | any 300-Ki ki nuke you favor |
| Ultimate 2 | free — this build runs a single Ultimate | any 300-Ki ki nuke you favor |
| Evasive | [[super-afterimage|Super Afterimage]] | racial taste — the slot matters less than the stamina it saves |
| Awoken | **[[purification|Purification]]** | [[potential-unleashed]] (lazy days), [[beast]] (damage-first days, mind the +20% intake stacking) |

Remember the punchline: **inside Purification this loadout is replaced by Kid Buu's kit anyway.** The custom slots are your *out-of-form* economy — charge, bind, sleep, and the transformation button. That's why nothing here is precious.

## Super Soul ladder

| Stage | Soul | Why |
|---|---|---|
| Early–forever | [[im-neither-kami-nor-piccolo|"I'm neither Kami nor Piccolo..."]] ([[pq-30|PQ 30]], 50% UF) | The doctrine soul: passive healing whenever stamina is full — which is always, by rule |
| Burst alternative | [[a-monster-no-im-a-devil|"A monster? No, I'm a devil!"]] ([[pq-47|PQ 47]], 50% UF) | Full Ki at battle start: transform on frame one, skip the opening charge |
| Farming sessions | [[shenron-really-went-the-extra-mile|"Shenron really went the extra mile."]] ([[pq-162|PQ 162]], 45% UF) | −10% damage, +10% Ki gain, **+25% drop rate** — the crystal grind's quiet accelerator |
| Meme tier | [[die|"Die!"]] (TP Shop rotation, 30 TP) | ×2 damage once per match on a sub-25%-HP Ultimate — hilarious on the one build that *plans* to survive at low HP |

## Purification mastery

The form is a stamina economy with a Kid Buu skin. The working rules:

1. **Activation costs 300 Ki** (ki-consume model) — with the PQ 47 soul or a Maximum Charge, it's available from the opening bell.
2. **The regen never stops.** Attacking normally pauses stamina recovery; in Purification it doesn't — your shield refuels *while you fight*. This single clause is why the build doesn't stall.
3. **Two things spend the bar:** the stretch-block (i-frames, costs stamina when used, not when hit) and the leaping step. Use both as purchases, not habits.
4. **A [[stamina-break|stamina break]] ejects you from the form** — and drops base-form Male Majin below the threshold simultaneously. That's the build's one catastrophic state: if the bar is flashing, disengage, gum, or sleep.
5. **The loop:** knock the target away → **[[vanishing-ball|Vanishing Ball]]** (the form's ~40%-harder edition, ~20% of boss HP per throw) → its knockback sets up the next throw → repeat until the Ki gauge objects → **[[quick-sleep|Quick Sleep]]** restores HP, Ki, *and* stamina → resume. Versus AI this cycles indefinitely; that's the whole "immortal" reputation.
6. **The bill is +25% damage taken from everything** — base-form's −25% shield does *not* follow you into the form. Purification trades defense for tempo; the HP pool underneath is your real armor.
7. You **can't change PQ areas while transformed** — drop the form before chasing objectives across the map.

## The Meditation lock

The community's longest-lived legal tech, still functional at final update (documented on the [[meditation]] and [[pve-farming-builds]] pages):

1. Equip [[meditation|Meditation]] and [[data-input|Data Input]].
2. Complete a full **Meditation** (Ki ceiling rises to 1,500 with auto-recovery running).
3. Trigger your **Limit Burst**, then cast **Data Input**.
4. The Ki auto-recovery **locks in permanently** for the match — never re-cast either skill, or the lock breaks.

Result: a Purification engine whose 300-Ki activations and sphere volleys refill themselves. Set it up at the start of long boss content; skip it for short PQs where the ritual costs more time than it saves.

## Endgame farming loops

| Loop | Route | What it pays |
|---|---|---|
| Crystal run | [[harbinger-of-doom|EM 20]] with UF, [[shenron-really-went-the-extra-mile|drop-rate soul]] equipped | [[demon-realm-crystal|Crystals]] at 50% + [[data-input|Data Input]] copies + TP |
| Capsule run | [[pq-114|PQ 114]] / [[pq-165|PQ 165]] | [[super-mix-capsule-z|SMC-Z]] at 100% — QQ Bang fuel without mixing |
| Dragon Balls | Time Patroller drops (the Sanud route) + [[buus-house|Buu's House]] feeding milestones | Wishes — 200 TP, [[soul-echo-device]], the character ladder |
| Raids | Any [[online-raids|raid event]] window | You are the damage-threshold anchor the lobby wants: unkillable, always shooting |
| TP income | EM 16/17 (~16 TP/run), first-time PQ clears, "I want medals!" wish | The 200-TP-per-ball-set exchange rate prices everything |

## PvP notes

Honesty section: this is a **PvE monster and a PvP gamble**. Competent humans do what AI never does — they hunt the stamina bar deliberately, and below the threshold you take +50–100% damage on the game's slowest legs. If you queue anyway:

- **Guard less, armor more** — [[explosive-buu-buu-punch|Explosive Buu Buu Punch]]'s armor clause and pre-emptive [[go-go-gum|gum]] setups beat holding block.
- **Purification's break-ejection is your loss condition**; bank stamina before transforming, and treat the form as a punish window, not a home.
- Respect the matchup chart: ki-super pressure ([[pvp-meta-stamina-wars|the meta's native language]]) taxes exactly the resource you can't spare.
- The Majin built for PvP is the **Female** one — #1 Strike lane, fastest break recovery. Different guide, different species of problem.

## Common mistakes

<div class="callout warn">
<span class="callout-label">The classic five</span>
<strong>1.</strong> Buying Health early — the racial pool plus the QQ Bang covers it; points belong in Stamina/Blast. <strong>2.</strong> Using Rise to Action because a guide for another race recommended it — it sells your shield for Ki. <strong>3.</strong> Farming crystals at EM 16/17 — that's the 8% folklore route; EM 20 pays 50%. <strong>4.</strong> Treating Quick Sleep as an emergency button only — inside Purification it's a scheduled pit stop. <strong>5.</strong> Re-casting Meditation after the lock — it breaks the permanent regen you just built.
</div>

## The checklist

1. Create: Male Majin, max height, min weight.
2. First session: mentor assigned, [[turn-retreat|Turn Retreat]] bought, Advancement Test 1 cleared.
3. Unlock [[nappa|Nappa]] → Lesson 1 → [[bomber-dx|Bomber DX]].
4. Farm [[pq-30|PQ 30]] (UF) → ["I'm neither Kami nor Piccolo..."](/super-souls/im-neither-kami-nor-piccolo).
5. Work [[gurus-house|Guru's House]] (caps 85→95) and feed [[buus-house|Buu's House]] continuously.
6. Complete **"Majin Awakening!"** → [[purification|Purification]].
7. Decisive Battle saga → buy [[go-go-gum|Go-Go Gum]] + [[dynamic-strong-suit|Dynamic Strong Suit]].
8. Farm [[pq-47|PQ 47]] (UF) → the full-Ki opener soul.
9. Farm [[pq-50|PQ 50]] and [[pq-58|PQ 58]] (UF) → [[explosive-buu-buu-punch|Explosive Buu Buu Punch]], **[[vanishing-ball|Vanishing Ball]]**.
10. [[pq-85|PQ 85]] → [[zigzag-express|Zigzag Express]] (your exclusive).
11. Finish the story → buy [[quick-sleep|Quick Sleep]] (12,000 z).
12. Advancement Tests 5 & 6 → [[maximum-charge|Maximum Charge]], [[potential-unleashed]].
13. Take [[majin-buu|Majin Buu]] (Advanced class) → [[angry-hit|Angry Hit]] + Innocence kit.
14. Lv 99 → gift [[characters/whis|Whis]] a tempura (100,000 z) → Lv 120; keep feeding him through 180.
15. [[pq-122|PQ 122]] + [[harbinger-of-doom|EM 20]] → [[meditation|Meditation]] + [[data-input|Data Input]] → practice the lock.
16. Run the EM 20 crystal loop (drop-rate soul on) until the [[immortal-majin|Immortal Majin 6★]] bang lands.
17. Attribute final spread: max Stamina, max Ki Blast, ~20 HP, 2 Ki.
18. Report to the nearest raid and refuse to die.
