# Product Requirements Document (PRD)

## Addition and Subtraction of Money — Grade 3 Math
### Intellia SG | Global Grade 3 Mathematics Curriculum — Section 6, Lesson 6.3

═══════════════════════════════════════════════════════════════════════════════

## 1. Executive Summary

This document defines the product requirements for the **"Addition and Subtraction
of Money"** interactive lesson module, delivered as **Lesson 6.3** within Intellia
SG's **Grade 3 Math** program (Section 6 — Money, following 6.1 *Money in Dollars
and Cents* and 6.2 *Decimal Notation for Money*). The module targets **Grade 3
students, ages 8–9**, and teaches them to add and subtract sums of money
expressed in dollars and cents, including regrouping/renaming across the
decimal point, giving change, and solving real-world money word problems.

The product is a standalone web page hosted at:

```
https://intelliasg.com/courses/grade-3-math/lessons/addition-and-subtraction-of-money/
```

It is built using **React (Vite + JSX, JavaScript/CSS)** and is designed to
**strictly mirror** the visual language, layout, and interaction structure
established at **https://equal-tau.vercel.app/** and its repository
**https://github.com/dsamyak/equal**. No deviation from that reference UI's
component structure, phase flow, or visual system is permitted — this module
reuses the same design system with money-specific content and simulations.

Audio narration uses **ElevenLabs exclusively** (Voice: **Alice**, Voice ID:
`Xb7hH8MSUJpSbSDYk0k2`, Model: `eleven_multilingual_v2`), with pre-generated
static `.mp3` files for all phase narrations and dynamic on-the-fly generation
for practice questions — matching the pipeline documented in
`audio_generation_pipeline.md` (the Number Bonds / Counting of Numbers Audio &
Narration Pipeline).

The module is themed as a **"Global Money Tour"** — students travel the world
with a cast of international friends (John, Mike, Sarah, Priya, Aisha, Yuki,
Carlos, Liam, Fatima, Wei, Noah, Emma) as they earn, spend, save, and make
change in markets, cafés, and shops around the globe. The theme reinforces the
platform's existing global-leaderboard identity (country-flag leaderboard)
while keeping all currency in a single consistent unit (dollars & cents) so
Grade 3 arithmetic stays curriculum-accurate — no currency conversion is taught.

The module follows Intellia's 6-phase learner journey:

- **Phase 0 — INTRO** → Welcome screen + 5-phase progress map
- **Phase 1 — WONDER** → Curiosity hook
- **Phase 2 — STORY** → Narrative-based concept introduction
- **Phase 3 — SIMULATE** → Sandbox-style interactive simulation (3 stations)
- **Phase 4 — PLAY** → IntelliPlay™ gamified practice (100 randomised questions)
- **Phase 5 — REFLECT** → Journal / LearnFlow AI prompt + completion badge

═══════════════════════════════════════════════════════════════════════════════

## 2. Product Vision & Goals

### Vision
To make adding and subtracting money feel like a joyful, real-world adventure
for 8–9 year olds — building fluency with dollars-and-cents arithmetic,
regrouping across the decimal point, and making change, through a globally
themed simulation-first, story-driven, and richly gamified experience.

### Goals

| Goal | Metric |
|---|---|
| Learning Completion | ≥85% of students complete all 6 phases |
| Practice Engagement | ≥90% attempt at least 10 practice questions |
| Score Achievement | Average challenge score ≥75% on first attempt |
| Session Duration | Average engagement ≥15–18 minutes per session |
| Curriculum Alignment | 100% aligned to Intellia Grade 3 Lesson 6.3 and cross-checked against global Grade 3 money standards |
| Phase Progression | ≥80% reach the Play phase in a single session |
| Simulation Interaction Rate | ≥95% attempt all 3 simulation stations |
| Global Reach Signal | Leaderboard reflects ≥10 distinct countries represented per cohort |

═══════════════════════════════════════════════════════════════════════════════

## 3. Target Users

### Primary: Grade 3 Students (Age 8–9)
- Comfortable with 3–4 digit whole-number addition/subtraction (per Section 2
  of the same course); money adds a decimal-point and regrouping challenge
- Learn concretely first (coins/notes → receipts/diagrams → abstract sums)
- Motivated by streaks, badges, stars, and a visible "world tour" map
- Enjoy stories with relatable, globally diverse characters and settings

### Secondary: Parents & Teachers
- Assign as classwork, homework, or global-competition enrichment
- Expect strict alignment with Intellia's published Grade 3 Money unit
- Monitor progress via phase-completion indicators and the country leaderboard

═══════════════════════════════════════════════════════════════════════════════

## 4. Curriculum Alignment

**Topic:** Addition and Subtraction of Money (Lesson 6.3)
**Programme:** Intellia SG Grade 3 Math — Section 6: Money
**Lesson URL:** `https://intelliasg.com/courses/grade-3-math/lessons/addition-and-subtraction-of-money/`
**Prerequisite lessons (same section):** 6.1 Money in Dollars and Cents, 6.2 Decimal Notation for Money
**Prerequisite skill (Section 2):** 2.1–2.4 Addition/subtraction up to 4-digit numbers with regrouping

### Source References (cross-checked, topic-only extraction)
- **Intellia SG Grade 3 Math**, Section 6 (Money) — Lessons 6.1, 6.2, 6.3
- **Singapore MOE Primary Mathematics Syllabus (Primary 3)** — Strand: Measurement, Sub-strand: Money — addition and subtraction of money in decimal notation, with/without regrouping, giving change
- **US Common Core-aligned Grade 2–3 money extension (2.MD.8 → Grade 3 practice)** — solving word problems involving dollars and cents using $ and ¢ symbols appropriately
- **UK National Curriculum Key Stage 2, Year 3** — add and subtract amounts of money to give change, using both £ and p in practical contexts (mapped here to $ and ¢)
- **Australian Curriculum Year 3 (ACMNA061)** — represent money values and perform simple addition and subtraction of money, including calculating change

### Learning Objectives Covered (Lesson 6.3)
- **LO1** Add two or more sums of money expressed in dollars and cents (with and without regrouping)
- **LO2** Subtract one sum of money from another, including regrouping across the decimal point (e.g., $5.00 − $2.35)
- **LO3** Calculate change from a given amount after a purchase
- **LO4** Solve one- and two-step real-world word problems involving money
- **LO5** Estimate a total or difference in money before calculating, to check reasonableness
- **LO6** Use correct notation and vocabulary: "$", "¢", "total", "altogether", "change", "left over", "spent", "saved"
- **LO7** Compare two money amounts and determine "how much more/less"

### Number Ranges
- **Easy:** Amounts up to $10.00, no regrouping, 2 addends
- **Medium:** Amounts up to $50.00, with regrouping, up to 3 addends or one subtraction with borrowing
- **Hard:** Amounts up to $100.00, multi-step (add then subtract / change-making), regrouping across multiple places

### Vocabulary Focus
"dollars", "cents", "altogether", "total", "change", "left over", "spent",
"saved", "how much more", "how much less", "regroup", "combine"

═══════════════════════════════════════════════════════════════════════════════

## 5. The 6-Phase Learner Journey (Intellia Model)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ INTRO SCREEN → Progress Map (5-step visual tracker, top bar)                │
│ Welcome: "Hello, Money Explorer! Let's go on a Global Money Tour! 🌍💰"      │
│ Lesson badge shown (locked). 5 glowing phase dots visible.                  │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 1 — WONDER (≈ 1–2 min)                                                │
│                                                                              │
│ Hook: "Sarah has $5.40. She wants to buy a book for $3.75. Will she have    │
│ enough money left over for a $1.00 juice box?"                             │
│                                                                              │
│ Visual: Animated coins and notes piling up, Sarah mascot puzzling          │
│ Animation: Coins fly into a purse, then some fly out toward a price tag    │
│ Narration (ElevenLabs): Alice voice reads the hook warmly                  │
│ → Mascot (LearnFlow robot, wearing a tiny backpack) appears thinking       │
│ → "Let's find out how to ADD and SUBTRACT money like a pro!"               │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 2 — STORY (≈ 3–4 min) — "A Day on the Global Money Tour"             │
│                                                                              │
│ Panel 1: John lands in Tokyo and buys a rice bowl for $4.25 and a          │
│          juice for $1.50. "How much did John spend altogether?" 🍱          │
│ Panel 2: Line up the decimals — cents under cents, dollars under dollars.  │
│          $4.25 + $1.50 = $5.75. "That's regrouping in action!"             │
│ Panel 3: Mike is in Nairobi with $10.00. He buys a mango snack for $6.40.  │
│          "How much change does Mike get back?" 🥭                          │
│ Panel 4: $10.00 − $6.40 = $3.60. "We borrow from the dollars to           │
│          subtract the cents — just like regrouping with whole numbers!"    │
│ Panel 5: Priya in Paris has $8.20 and $2.90 in two pockets. "How much      │
│          money does she have altogether?" 🥐                              │
│ Panel 6: $8.20 + $2.90 = $11.10 — "When cents add past 100, we carry       │
│          a whole dollar over — just like carrying tens becomes a hundred!" │
│                                                                              │
│ → Illustrated story panels (animated slide-in), ElevenLabs narration       │
│ → Key vocabulary highlighted: "altogether", "change", "regroup"           │
│ → Vertical money-column diagram introduced (dollars | cents)              │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 3 — SIMULATE (≈ 6–7 min)                                             │
│                                                                              │
│ 3 Interactive Stations — student must complete all 3 to advance           │
│                                                                              │
│ Station A — "The Piggy Bank Counter" (Concrete)                           │
│ Drag coins & notes into a piggy bank to build a target amount, then add   │
│ a second pile and read the combined total.                                │
│                                                                              │
│ Station B — "The Shopkeeper's Till" (Pictorial)                          │
│ A receipt shows items and prices; student stacks a column-addition        │
│ diagram (dollars | cents) to find the total, then calculates change       │
│ from a given note.                                                        │
│                                                                              │
│ Station C — "Fill the Money Sentence" (Abstract)                        │
│ "$___ + $___ = $___" or "$___ − $___ = $___" — fill one blank using       │
│ a decimal-aware number pad ($ and ¢ toggle).                              │
│                                                                              │
│ → Mascot reacts to each completed station                                 │
│ → ElevenLabs narrates each station instruction and feedback               │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 4 — PLAY (≈ 7–9 min)                                                 │
│                                                                              │
│ IntelliPlay™ Level: 100 randomised questions across 10 "Global Money       │
│ Tour" worlds (cities). 10 questions per world, world unlocks at ≥6/10.     │
│ Stars (1–3), XP, badges, and streak fire counter active.                  │
│ → Mastery gates the world map; encouragement-first feedback               │
│ → Global leaderboard shows top learners with country flags 🏳️            │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 5 — REFLECT (≈ 1–2 min)                                              │
│                                                                              │
│ Journal prompt: "If you had $20.00, what would you buy on your own        │
│ money tour — and how much change would you get back?"                     │
│ Or: LearnFlow AI chat — type/speak your understanding                     │
│ Lesson complete badge unlocks here. Summary of XP + badges shown.         │
│ → "Share with your teacher!" button (screenshot / export)                 │
└────────────────────────────────────────────────────────────────────────────┘
```

═══════════════════════════════════════════════════════════════════════════════

## 6. Phase 3 — Simulation Design (Detailed)

### 6.1 Station A — The Piggy Bank Counter (Concrete)

**Visual:**
- A large illustrated piggy bank with a transparent belly showing coins/notes dropped in
- A tray of draggable coin/note assets: 1¢, 5¢, 10¢, 25¢, $1, $5, $10, $20
- "Fill the piggy bank with $3.65!" instruction narrated by Alice (ElevenLabs)

**Interaction:**
- Student drags coins/notes into the piggy bank one at a time
- A running total updates live: "$0.00 → $3.65"
- Once the target is reached, a second target amount appears ("Now add $1.20 more!")
- Combined running total updates as the second amount is dropped in

**Feedback:**
- Correct total on submit → mascot cheers, "Perfect! You built $4.85 altogether!" 🎉
- Overshoot/undershoot → gentle shake, "So close! Check your coins again."

**Variants per round (randomised):**
- Round 1: Build $2.50 then add $1.25 (no regrouping)
- Round 2: Build $4.75 then add $2.60 (cents regroup past $1.00)
- Round 3: Build $8.90 then subtract a $5.00 note pulled back out (introduces "take away")
- Round 4: Build $15.30, remove items to reach a target change amount

### 6.2 Station B — The Shopkeeper's Till (Pictorial)

**Visual:**
- A themed shop counter (bakery, market stall, or souvenir shop per city/world)
- A printed receipt showing 2–3 items with prices (e.g., Bread $2.40, Juice $1.35)
- A vertical column-addition scaffold (dollars column | decimal point | cents column)

**Interaction:**
- Student drags each price into the correct column position, aligning decimals
- Taps "Add it up" to reveal the running column sum with a regroup-carry animation when cents exceed 100
- Second stage: given a payment note (e.g., "Paid with $10.00"), student computes and enters the change

**Feedback:**
- Correct total/change → cash register "cha-ching" animation + mascot happy
- Misaligned decimal column → gentle highlight showing the correct alignment
- Wrong change → hint reveals the subtraction column with the borrow step animated

**Rounds (3 rounds per station, increasing complexity):**
- Round 1: 2 items, no regrouping, exact payment (find total only)
- Round 2: 2 items with regrouping, change from a round note
- Round 3: 3 items, regrouping in both dollars and cents, change from a larger note

### 6.3 Station C — Fill the Money Sentence (Abstract)

**Visual:**
```
$ ___ + $ ___ = $ ___         or         $ ___ − $ ___ = $ ___
```
(one blank highlighted for input; the other two values visible)

**Interaction:**
- Decimal-aware number pad (0–9, decimal point, $/¢ toggle, backspace)
- Piggy-bank/column diagram shown above as a visual scaffold ("Show me the coins" hint button)
- On submit: correct → bounce animation; incorrect → shake + hint

**Variants (which blank is missing, rotated per round):**
- Find total: $4.25 + $1.50 = ___
- Find missing addend: $2.90 + ___ = $8.20
- Find difference/change: $10.00 − $6.40 = ___
- Find minuend: ___ − $3.75 = $1.65

ElevenLabs narrates each sentence aloud when displayed.

═══════════════════════════════════════════════════════════════════════════════

## 7. Phase 4 — Question Bank (100 Randomised Questions)

### 7.1 Question Types (10 types × 10 questions = 100 total)

| Type | Description | Example |
|---|---|---|
| Q1 | Add two money amounts (no regrouping) | $2.30 + $1.45 = ___ |
| Q2 | Add two money amounts (with regrouping) | $4.75 + $2.60 = ___ |
| Q3 | Add three money amounts | $1.20 + $3.15 + $2.40 = ___ |
| Q4 | Subtract money amounts (no regrouping) | $8.90 − $3.50 = ___ |
| Q5 | Subtract money amounts (with regrouping) | $10.00 − $6.40 = ___ |
| Q6 | Calculate change from a purchase | Sarah pays $10.00 for a $7.35 toy. How much change? |
| Q7 | Word problem — combined total (global context) | John buys a rice bowl for $4.25 and juice for $1.50 in Tokyo. How much altogether? |
| Q8 | Word problem — comparison ("how much more/less") | Priya has $11.10, Aisha has $8.20. How much more does Priya have? |
| Q9 | Two-step word problem (buy then get change, or buy two then subtract from budget) | Mike has $20.00. He buys a hat for $12.50 and a scarf for $4.30. How much money does he have left? |
| Q10 | Estimate then check (round to nearest dollar) | Estimate: $6.85 + $3.20 is closest to which amount: $9, $10, $11, $12? |

### 7.2 Question Distribution by Difficulty

| Type | Count | Easy (≤$10) | Medium (≤$50) | Hard (≤$100, multi-step) |
|---|---|---|---|---|
| Q1 | 10 | 5 | 3 | 2 |
| Q2 | 10 | 4 | 4 | 2 |
| Q3 | 10 | 3 | 4 | 3 |
| Q4 | 10 | 5 | 3 | 2 |
| Q5 | 10 | 3 | 4 | 3 |
| Q6 | 10 | 4 | 4 | 2 |
| Q7 | 10 | 4 | 4 | 2 |
| Q8 | 10 | 3 | 4 | 3 |
| Q9 | 10 | 2 | 4 | 4 |
| Q10 | 10 | 4 | 4 | 2 |
| **TOTAL** | **100** | **37** | **38** | **25** |

### 7.3 Global Names, Cities & Objects Used in Word Problems

**Names (global, gender-balanced):** John, Mike, Sarah, Priya, Aisha, Yuki,
Carlos, Liam, Fatima, Wei, Noah, Emma, Diego, Hana, Kwame, Olivia

**Cities/Worlds:** Tokyo, Nairobi, Paris, Rio de Janeiro, London, Cairo, Sydney,
New York, Mumbai, Reykjavik

**Objects/Contexts:** rice bowls, juice boxes, mango snacks, croissants, football
stickers, souvenir postcards, ice cream cones, notebooks, bus tickets, market
fruit, toy cars, scarves, hats, museum tickets

### 7.4 Word Problem Format

**Combined total:**
> "[Name] buys a [item] for $[price1] and a [item] for $[price2] in [city].
> How much did [he/she] spend altogether?"

**Change:**
> "[Name] pays $[amount] for a [item] that costs $[price]. How much change
> does [he/she] get back?"

**Two-step:**
> "[Name] has $[budget]. [He/She] buys a [item] for $[price1] and a [item]
> for $[price2]. How much money does [he/she] have left?"

### 7.5 Language Requirements

All questions use consistent, curriculum-approved vocabulary:
"altogether", "total", "change", "left over", "spent", "how much more/less",
"regroup" — matching Intellia's Grade 3 Lesson 6.3 style and cross-checked
against global Grade 3 money-unit phrasing conventions.

═══════════════════════════════════════════════════════════════════════════════

## 8. Gamification Design

### 8.1 Reward System
- **Coins (🪙):** Earned per 10-question world (1–3 coin-stars based on score)
- **XP Points:** 10 XP correct first try | 7 XP second try | 5 XP with hint used
- **Streak 🔥:** Fire counter for consecutive correct answers
- **Streak Bonus:** +5 XP per correct answer when streak ≥ 5

### 8.2 Badges (Unlockable)
- 🏅 **"World Traveler"** — Complete Wonder + Story phases
- 🥈 **"Money Builder"** — Complete all 3 Simulation stations
- 🥇 **"Money Master"** — Score ≥80% on Play phase
- 💎 **"Perfect Purse"** — Score 10/10 in any world
- 🔥 **"Streak Star"** — Achieve a streak of 10 consecutive correct answers
- 🌟 **"Full Journey"** — Complete all 6 phases (lesson complete badge)
- 🧮 **"Change Champion"** — Answer 5 change-making questions correctly (Q6)
- 🌍 **"Global Explorer"** — Complete a world in every one of the 10 cities

### 8.3 Feedback Mechanics
- ✅ **Correct:** Bounce animation + mascot happy mood + ElevenLabs celebration
  audio ("Amazing! You counted every cent!") + floating XP + streak increment
- ❌ **Incorrect (Attempt 1):** Gentle shake + "Not quite! Let's line up the
  decimals again." + Hint 1 (column diagram highlighted)
- ❌ **Incorrect (Attempt 2):** Stronger shake + Hint 2 (animated regroup/carry
  walkthrough) + "Watch me add it up! Can you follow along?"
- ❌ **Incorrect (Attempt 3):** Answer revealed with full animated explanation,
  read aloud, no score penalty — encouragement only

No negative scoring. Encouragement-first approach always.

### 8.4 World Map (IntelliPlay™ Level Progression — "Global Money Tour")
- World 1 — **Tokyo Market** (Q1–10, easy, no regrouping, ≤$10)
- World 2 — **Nairobi Bazaar** (Q11–20, easy-med, light regrouping, ≤$20)
- World 3 — **Paris Café** (Q21–30, medium, regrouping, ≤$30)
- World 4 — **Rio Carnival Stalls** (Q31–40, medium, change-making, ≤$40)
- World 5 — **London High Street** (Q41–50, medium-hard, comparisons, ≤$50)
- World 6 — **Cairo Souk** (Q51–60, hard, two-step problems, ≤$60)
- World 7 — **Sydney Harbour Shops** (Q61–70, hard, mixed regrouping, ≤$70)
- World 8 — **New York Corner Store** (Q71–80, hard, multi-step, ≤$80)
- World 9 — **Mumbai Street Market** (Q81–90, hardest, estimation + exact, ≤$90)
- World 10 — **Reykjavik Gift Shop** (Q91–100, hardest, all types mixed, ≤$100)

Unlock gate: ≥6/10 correct (1-star minimum) required to advance to next world.
3 stars in a world unlocks a hidden "Bonus Souvenir Challenge" (3 extra questions).

### 8.5 Global Leaderboard
- Displays top learners with **name + country flag** (mirrors the existing
  Intellia leaderboard pattern seen across the platform)
- Ranked by total XP earned in this module; resets are session/cohort based
- Encourages friendly cross-country competition without exposing any
  personally identifiable information beyond a display name and flag

### 8.6 Mascot (LearnFlow AI Companion)
- Character: Friendly robot — "LearnFlow" wearing a tiny explorer backpack
- Mood states: idle | curious | happy | thinking | celebrating | encouraging
- Appearances: Wonder hook, Story narration, Simulation feedback, Reflect phase
- Audio: All mascot speech via ElevenLabs Alice voice (pre-generated `.mp3`)

═══════════════════════════════════════════════════════════════════════════════

## 9. Audio & Narration Design

### 9.1 ElevenLabs Pipeline (per `audio_generation_pipeline.md`)
- **Voice Provider:** ElevenLabs (ONLY — no browser Web Speech API fallback)
- **Voice Name:** Alice (Clear, Engaging Educator)
- **Voice ID:** `Xb7hH8MSUJpSbSDYk0k2`
- **Model:** `eleven_multilingual_v2`
- **API Key Env Var:** `VITE_ELEVENLABS_API_KEY`

### 9.2 Speech Styles Mapped to ElevenLabs Settings

| Style | Stability | Similarity Boost | Style | Speaker Boost |
|---|---|---|---|---|
| `celebration` | 0.12 | 0.45 | 0.75 | ✅ |
| `encouragement` | 0.16 | 0.50 | 0.65 | ✅ |
| `question` | 0.20 | 0.55 | 0.55 | ✅ |
| `emphasis` | 0.16 | 0.50 | 0.60 | ✅ |
| `thinking` | 0.24 | 0.60 | 0.35 | ✅ |
| `statement` / `instruction` | 0.20 | 0.55 | 0.50 | ✅ |

### 9.3 Content Policy: Paragraphs & Questions ONLY
> **IMPORTANT:** Audio is generated ONLY for paragraph text and questions.
> Titles, headings, and section labels are NEVER narrated. This prevents
> repetitive title reading and keeps narration focused on educational content.

### 9.4 Pre-generated Audio Files (Offline — `scripts/generate_audio.js`)
All phase narration lines (Wonder hook, Story panels, Simulate instructions,
Reflect prompt, badge-unlock messages, world-completion lines) are
pre-generated offline and stored as static `.mp3` in `public/assets/audio/`.
`audioMap.js` is auto-generated and maps exact text strings → file paths.
The frontend checks `audioMap` first; dynamic generation only applies to
Play-phase questions not present in the map.

### 9.5 Dynamic Generation
Practice questions (Phase 4) are generated dynamically if not pre-cached.
Requires `VITE_ELEVENLABS_API_KEY` in `.env.local`. If the key is absent,
narration silently skips (no browser TTS fallback). An in-memory cache
prevents re-fetching the same text.

### 9.6 Segment Synchronisation
Narration is parsed as an array of segments (one per sentence). While segment
`i` plays, segment `i+1` is eagerly preloaded, guaranteeing seamless,
gap-free narration across multi-sentence scripts (HTML5 Audio API).

### 9.7 Narration Script Examples

**Phase 1 (Wonder) — style: `thinking`**
> "Sarah has five dollars and forty cents. She wants to buy a book for three
> dollars and seventy-five cents."
> "Will she have enough money left over for a one dollar juice box?"
> "Let's find out how to add and subtract money like a pro!"

**Phase 2 (Story, Panel 1) — style: `statement`**
> "John lands in Tokyo and buys a rice bowl for four dollars and twenty-five
> cents, and a juice for one dollar and fifty cents."
> "How much did John spend altogether?"

**Phase 3 (Station A) — style: `instruction`**
> "Drag the coins and notes into the piggy bank. Fill it up to three dollars
> and sixty-five cents!"

**Phase 4 (Correct feedback) — style: `celebration`**
> "Amazing! You counted every cent! You are a Money Master!"

**Phase 5 (Reflect) — style: `thinking`**
> "What a journey around the world today! What would you buy with twenty
> dollars, and how much change would you get back?"

═══════════════════════════════════════════════════════════════════════════════

## 10. UX & Visual Design Requirements

### 10.1 Visual Theme
- **Brand:** Intellia SG — Think. Explore. Become.
- **Reference UI:** `https://equal-tau.vercel.app/` (mirror exactly)
- **Reference Repo:** `https://github.com/dsamyak/equal`
- **Colours:** Match the reference site exactly — primary blue, accent
  gold/yellow for rewards, soft coral/red for wrong-answer shake states,
  white card backgrounds with soft drop shadows, distinct phase-band colours
- **Typography:** Rounded, playful — Nunito or Fredoka One
- **Illustrations:** Cartoon-style, child-friendly, culturally respectful
  global-city imagery (market stalls, cafés, shopfronts)
- **Money Assets:** Illustrated coins (1¢, 5¢, 10¢, 25¢) and notes ($1, $5,
  $10, $20), consistent style across all stations and diagrams

### 10.2 Layout Structure (mirrors equal-tau.vercel.app)
- **Top Bar:** Intellia logo | Lesson title "Addition and Subtraction of Money" | 5-phase dot tracker
- **Main Area:** Phase content (fills screen, responsive, smooth phase transitions)
- **Bottom Bar:** XP counter | Coin-star count | Streak fire | Phase navigation arrows
- **Sidebar:** Hidden on mobile; shown on tablet+ as vertical phase map

### 10.3 Money Column Diagram (Primary Visual Component)
Used throughout all phases:
- Two-column layout: **Dollars | Cents**, separated by a bold decimal point
- Each addend shown as a row; carried/borrowed values animate with a small
  "+1" or "−1" chip moving between columns during regrouping
- Missing value shown as a dashed-border cell with "?" inside
- Totals animate in with a count-up effect

### 10.4 Accessibility
- Large tap targets (minimum 44×44px on all interactive elements)
- WCAG AA colour contrast on all text elements
- All narration via ElevenLabs (premium, consistent voice)
- Keyboard navigable (Tab + Enter for all interactions)
- No mandatory time pressure (optional timer toggle in challenge mode only)
- Drag interactions have touch-equivalent tap+tap fallback

### 10.5 Responsive Design
- Primary: iPad / tablet (768px+) — classroom context
- Secondary: Desktop browser (1024px+)
- Tertiary: Mobile (375px+) — stacked single-column layout

═══════════════════════════════════════════════════════════════════════════════

## 11. Content Requirements

### 11.1 Simulation Visuals
- Money column diagrams: dollars | cents, with regroup-carry animation
- Coin/note asset pool, consistent illustration style, themed per world/city
- Shop receipt cards: clean whitespace, 2–3 line items with prices

### 11.2 Question Bank Coverage
- All 10 question types × 10 questions = 100 unique question objects in `questionBank.js`
- Questions randomised per session using Fisher-Yates shuffle
- No two sessions present the same question order
- MCQ/answer distractors always plausible (off-by-a-cent, off-by-a-dollar, or reversed operation)

### 11.3 Audio Script Parity (1:1 Strict Parity Rule)
Every on-screen text string that is narrated must match the narration script
text exactly — same words, same punctuation. This prevents confusion for
young learners who are simultaneously listening and reading. Any UI text
change requires updating both the `generate_audio.js` phrases array and the
`narration.js` file.

═══════════════════════════════════════════════════════════════════════════════

## 12. Success Criteria (v1.0)

| Criterion | Target |
|---|---|
| All 100 questions randomised correctly | ✅ Required |
| All 3 simulation stations functional | ✅ Required |
| All 6 phases navigable end-to-end | ✅ Required |
| Gamification (XP, coin-stars, 8 badges) working | ✅ Required |
| World map 10-world progression logic correct | ✅ Required |
| ElevenLabs audio plays for all phase narration | ✅ Required |
| Audio pipeline (pre-gen + dynamic) functional | ✅ Required |
| Mobile/tablet responsive layout | ✅ Required |
| Grade 3 Money curriculum 100% covered | ✅ Required |
| Loads in < 3 seconds (Vite production build) | ✅ Required |
| WCAG AA accessible | ✅ Required |
| UI matches equal-tau.vercel.app structure | ✅ Required |
| Global leaderboard with country flags functional | ✅ Required |
| Hosted correctly at intelliasg.com lesson URL | ✅ Required |

═══════════════════════════════════════════════════════════════════════════════

## 13. Out of Scope (v1.0)
- Currency conversion between countries (all amounts remain in $ and ¢)
- Teacher dashboard / backend analytics
- Student login / account persistence across devices (beyond 24h local resume)
- Multiplayer or real-time class competition features
- Parent progress report emails
- Print worksheet generation
- Lessons 6.1 (Money in Dollars and Cents) and 6.2 (Decimal Notation for Money) — separate modules
- Assessment against the full curriculum (broader test engine)

═══════════════════════════════════════════════════════════════════════════════

**Document Version:** 1.0 | July 2026
**Product:** Intellia SG — Grade 3 Math, Lesson 6.3
**Lesson Title:** Addition and Subtraction of Money
**Curriculum:** Intellia Grade 3 Math (Section 6: Money), cross-referenced against global Grade 3 money standards
**Reference UI:** `https://equal-tau.vercel.app/`
**Reference Repo:** `https://github.com/dsamyak/equal`
**Audio Pipeline:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`)
**Parent Course Page:** `https://intelliasg.com/courses/grade-3-math/`
**Lesson URL:** `https://intelliasg.com/courses/grade-3-math/lessons/addition-and-subtraction-of-money/`
