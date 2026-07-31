# Technical Requirements Document (TRD)

## Addition and Subtraction of Money — Grade 3 Math
### Intellia SG | Global Grade 3 Mathematics Curriculum — Section 6, Lesson 6.3

═══════════════════════════════════════════════════════════════════════════════

## 1. Technical Overview

This document specifies the architecture, component design, state management,
data models, simulation logic, gamification implementation, audio pipeline,
and quality standards for the **"Addition and Subtraction of Money"**
interactive lesson module (Lesson 6.3) within Intellia SG's **Grade 3 Math**
program.

The module is a **React 18 application (Vite + JSX)**, structured identically
to the reference repository `https://github.com/dsamyak/equal`, and styled to
match `https://equal-tau.vercel.app/`. It will be embedded at:

```
https://intelliasg.com/courses/grade-3-math/lessons/addition-and-subtraction-of-money/
```

Audio narration uses **ElevenLabs exclusively** (no browser Web Speech API
fallback), implementing the exact pipeline architecture specified in
`audio_generation_pipeline.md`, adapted for this lesson's money-specific
scripts (Voice: Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`).

═══════════════════════════════════════════════════════════════════════════════

## 2. Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| UI Framework | React 18 (JSX, Vite) | Matches `equal` repo structure |
| State Management | `useState` + `useReducer` | Sufficient for single-module complexity |
| Styling | CSS Modules + Tailwind | Matches existing repo CSS approach |
| Icons | Lucide React | Available in artifact environment |
| Animation | CSS keyframes + transitions | No external dependency needed |
| SVG Diagrams | Inline SVG (React) | Coins, notes, money-column diagrams |
| Persistence | `localStorage` | Session state, 24h resume, no backend needed |
| Audio (Primary) | ElevenLabs API | Premium, consistent voice (Alice) |
| Audio (Playback) | HTML5 Audio API (`new Audio()`) | Browser-native, no library needed |
| Math | Vanilla JS (integer-cent arithmetic) | Avoids floating-point rounding errors |
| Build Tool | Vite | Matches repo (`vite.config.js` present) |

**Critical implementation note:** All money arithmetic MUST be performed in
**integer cents** internally (e.g., `$4.25` → `425`) and only formatted to
`$X.XX` strings for display/narration. Never perform arithmetic directly on
floating-point dollar values, to avoid classic binary floating-point errors
(e.g., `0.1 + 0.2 !== 0.3`).

═══════════════════════════════════════════════════════════════════════════════

## 3. Project Structure (mirrors `equal` repo)

```
money-addition-subtraction/
├── public/
│   ├── assets/
│   │   ├── audio/                       # Pre-generated .mp3 files (ElevenLabs)
│   │   │   ├── audio_wonder_hook_0.mp3
│   │   │   ├── audio_story_panel1_0.mp3
│   │   │   ├── audio_story_panel2_0.mp3
│   │   │   ├── audio_story_panel3_0.mp3
│   │   │   ├── audio_story_panel4_0.mp3
│   │   │   ├── audio_story_panel5_0.mp3
│   │   │   ├── audio_story_panel6_0.mp3
│   │   │   ├── audio_station_a_instruction_0.mp3
│   │   │   ├── audio_station_b_instruction_0.mp3
│   │   │   ├── audio_station_c_instruction_0.mp3
│   │   │   ├── audio_correct_0.mp3
│   │   │   ├── audio_reflect_prompt_0.mp3
│   │   │   └── ...                      # all phase phrases pre-generated
│   │   └── images/
│   │       ├── mascot-idle.svg
│   │       ├── mascot-happy.svg
│   │       ├── mascot-thinking.svg
│   │       ├── mascot-celebrate.svg
│   │       ├── coin-1c.svg / coin-5c.svg / coin-10c.svg / coin-25c.svg
│   │       ├── note-1.svg / note-5.svg / note-10.svg / note-20.svg
│   │       └── world-map-bg.svg
├── src/
│   ├── main.jsx                         # React entry point
│   ├── App.jsx                          # Root component, global state (useReducer)
│   ├── App.css                          # Global styles (mirrors equal repo CSS)
│   ├── components/
│   │   ├── IntroScreen.jsx              # Welcome + lesson overview + phase dot tracker
│   │   ├── ProgressMap.jsx              # 5-phase dot tracker (top bar)
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx          # Phase 1: Hook animation + ElevenLabs narration
│   │   │   ├── StoryPhase.jsx           # Phase 2: Illustrated narrative panels
│   │   │   ├── SimulatePhase.jsx        # Phase 3: Simulation station wrapper
│   │   │   ├── PlayPhase.jsx            # Phase 4: IntelliPlay™ quiz engine
│   │   │   └── ReflectPhase.jsx         # Phase 5: Journal + completion badge
│   │   ├── simulations/
│   │   │   ├── PiggyBankStation.jsx     # Station A: Drag coins/notes to build totals
│   │   │   ├── ShopTillStation.jsx      # Station B: Receipt → column addition/change
│   │   │   └── MoneySentenceStation.jsx # Station C: Fill "$__ + $__ = $__"
│   │   ├── quiz/
│   │   │   ├── QuestionRenderer.jsx     # Polymorphic dispatcher → type-specific component
│   │   │   ├── AddNoRegroupQ.jsx        # Q1
│   │   │   ├── AddRegroupQ.jsx          # Q2
│   │   │   ├── AddThreeQ.jsx            # Q3
│   │   │   ├── SubNoRegroupQ.jsx        # Q4
│   │   │   ├── SubRegroupQ.jsx          # Q5
│   │   │   ├── ChangeQ.jsx              # Q6
│   │   │   ├── WordProbTotalQ.jsx       # Q7
│   │   │   ├── WordProbCompareQ.jsx     # Q8
│   │   │   ├── WordProbTwoStepQ.jsx     # Q9
│   │   │   ├── EstimateQ.jsx            # Q10
│   │   │   └── HintOverlay.jsx          # Hint 1 & 2 + animated explanation after 3 fails
│   │   ├── gamification/
│   │   │   ├── XPTracker.jsx            # XP bar + floating XP animation
│   │   │   ├── CoinStarRating.jsx       # 1–3 coin-star rating per world
│   │   │   ├── BadgePanel.jsx           # Badge unlock toast + panel
│   │   │   ├── StreakCounter.jsx        # Fire streak counter
│   │   │   ├── WorldMap.jsx             # 10-world "Global Money Tour" map
│   │   │   └── Leaderboard.jsx          # Name + country-flag leaderboard
│   │   └── shared/
│   │       ├── Mascot.jsx               # LearnFlow robot with mood states
│   │       ├── MoneyColumnDiagram.jsx   # Reusable SVG: dollars | cents columns
│   │       ├── CoinNoteTray.jsx         # Draggable coin/note source tray
│   │       ├── PiggyBank.jsx            # Droppable piggy-bank zone with live total
│   │       ├── MoneyNumberPad.jsx       # Decimal-aware digit input (0–9, ., $/¢ toggle)
│   │       └── FeedbackOverlay.jsx      # Correct/incorrect overlay with animation
│   ├── data/
│   │   ├── questionBank.js              # 100 question objects (all types)
│   │   └── storyContent.js              # Story phase panel data (text + visuals)
│   ├── hooks/
│   │   ├── useAudio.js                  # ElevenLabs + HTML5 Audio playback hook
│   │   ├── useGameState.js              # Gamification state hook
│   │   └── useLocalStorage.js           # Session persistence hook (24hr resume)
│   └── utils/
│       ├── audioMap.js                  # AUTO-GENERATED: text → .mp3 path map
│       ├── shuffle.js                   # Fisher-Yates randomisation
│       ├── money.js                     # Integer-cent arithmetic + $X.XX formatting
│       ├── scoring.js                   # XP + coin-star calculation + distractor gen
│       └── badgeEngine.js               # Badge unlock condition logic
├── scripts/
│   ├── generate_audio.js                # Offline ElevenLabs audio pre-generation
│   └── clean_audio.js                   # Remove orphaned .mp3 files
├── api/
│   └── elevenlabs.js                    # ElevenLabs proxy (if server-side key needed)
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

═══════════════════════════════════════════════════════════════════════════════

## 4. Application State Architecture

### 4.1 Global State (`App.jsx` — `useReducer`)

```javascript
const initialState = {
  // Navigation
  phase: 'intro',              // 'intro'|'wonder'|'story'|'simulate'|'play'|'reflect'|'results'
  storyPanel: 0,                // 0–5 (6 story panels)
  currentSimStation: 0,         // 0=PiggyBank, 1=ShopTill, 2=MoneySentence
  simStationsComplete: [false, false, false],
  simRound: 0,                  // Round index within current station (0–3)

  // Play / Challenge phase
  questionSet: [],              // 100 shuffled Question objects
  currentQuestion: 0,           // 0–99
  currentWorld: 0,               // 0–9 (10 worlds/cities)
  worldScores: Array(10).fill(null),
  hintsUsed: 0,
  attemptCount: 0,               // Attempts on current question (max 3)

  // Gamification
  xp: 0,
  totalCoinStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],                    // Array of unlocked badge IDs
  changeQuestionsCorrect: 0,     // Tracks Q6 for "Change Champion" badge

  // Session metadata
  phaseComplete: {
    wonder: false, story: false, simulate: false,
    play: false, reflect: false,
  },
  sessionId: crypto.randomUUID(),

  // Settings
  audioEnabled: true,             // ElevenLabs narration on/off
  musicEnabled: false,            // Background ambient music (off by default)
};
```

### 4.2 Reducer Action Types

```javascript
const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  NEXT_STORY_PANEL: 'NEXT_STORY_PANEL',
  ADVANCE_SIM_STATION: 'ADVANCE_SIM_STATION',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  NEXT_SIM_ROUND: 'NEXT_SIM_ROUND',
  LOAD_QUESTIONS: 'LOAD_QUESTIONS',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  USE_HINT: 'USE_HINT',
  NEXT_QUESTION: 'NEXT_QUESTION',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  TOGGLE_MUSIC: 'TOGGLE_MUSIC',
  RESTORE_SESSION: 'RESTORE_SESSION',
  RESET_SESSION: 'RESET_SESSION',
};
```

### 4.3 Key Reducer Logic

```javascript
// ANSWER_CORRECT dispatch
case ACTIONS.ANSWER_CORRECT: {
  const xpEarned = calcXP(state.attemptCount + 1, state.hintsUsed, state.streak);
  const newStreak = state.streak + 1;
  const worldIndex = Math.floor(state.currentQuestion / 10);
  const newWorldScore = (state.worldScores[worldIndex] || 0) + 1;
  const updatedWorldScores = [...state.worldScores];
  updatedWorldScores[worldIndex] = newWorldScore;
  const question = state.questionSet[state.currentQuestion];
  return {
    ...state,
    xp: state.xp + xpEarned,
    streak: newStreak,
    maxStreak: Math.max(state.maxStreak, newStreak),
    worldScores: updatedWorldScores,
    totalCoinStars: calcTotalCoinStars(updatedWorldScores),
    changeQuestionsCorrect: question.type === 'change'
      ? state.changeQuestionsCorrect + 1 : state.changeQuestionsCorrect,
    hintsUsed: 0,
    attemptCount: 0,
  };
}

// ANSWER_INCORRECT dispatch
case ACTIONS.ANSWER_INCORRECT: {
  return {
    ...state,
    streak: 0,
    attemptCount: state.attemptCount + 1,
  };
}
```

═══════════════════════════════════════════════════════════════════════════════

## 5. Question Data Model

### 5.1 Question Schema

```typescript
interface Question {
  id: string;                 // e.g. "Q1_003", "Q9_008"
  type: QuestionType;         // One of 10 enum values (see below)
  world: number;               // 0–9 (which world/city this belongs to)
  difficulty: 1 | 2 | 3;       // 1=easy(≤$10), 2=medium(≤$50), 3=hard(≤$100)

  // Core money values — ALL stored as integer cents internally
  amountACents: number;        // First amount (in cents)
  amountBCents?: number;       // Second amount (in cents), if applicable
  amountCCents?: number;       // Third amount (in cents), for Q3/Q9
  operation: 'add' | 'subtract' | 'compare' | 'estimate';
  missingSlot: 'amountA' | 'amountB' | 'total' | 'change';
  totalCents: number;          // Computed result, in cents

  // Rendering
  questionText: string;        // Full narrated question text (ElevenLabs reads this)
  visual: VisualType;          // 'coinTray' | 'receipt' | 'columnDiagram' | 'sentence'

  // MCQ
  options?: string[];          // 4 MCQ options, formatted as "$X.XX", always includes correctAnswer

  // Hints
  hint1: string;                // Shown after 1 wrong attempt
  hint2: string;                // Shown after 2 wrong attempts (animation trigger)
  explanation: string;          // Full text explanation after 3 fails (read aloud)

  // Word problems only
  characterName?: string;       // e.g. "John", "Priya"
  city?: string;                 // e.g. "Tokyo", "Nairobi"
  itemNames?: string[];         // e.g. ["rice bowl", "juice"]

  // Answer
  correctAnswerCents: number;    // Correct answer, in integer cents
}

type QuestionType =
  | 'add_no_regroup'      // Q1
  | 'add_regroup'         // Q2
  | 'add_three'           // Q3
  | 'sub_no_regroup'      // Q4
  | 'sub_regroup'         // Q5
  | 'change'              // Q6
  | 'word_problem_total'  // Q7
  | 'word_problem_compare'// Q8
  | 'word_problem_two_step' // Q9
  | 'estimate';           // Q10

type VisualType =
  | 'coinTray'        // Coin/note visual with counts
  | 'receipt'         // Shop receipt card with line items
  | 'columnDiagram'   // Dollars | cents column addition/subtraction diagram
  | 'sentence';       // "$__ + $__ = $__" with highlighted blank
```

### 5.2 Sample Question Objects

```javascript
// Q2 — Add With Regrouping
{
  id: "Q2_004",
  type: "add_regroup",
  world: 2,
  difficulty: 2,
  amountACents: 475, amountBCents: 260, totalCents: 735,
  operation: "add",
  missingSlot: "total",
  questionText: "Priya has 4 dollars and 75 cents in one pocket, and 2 dollars and 60 cents in another. How much does she have altogether?",
  visual: "columnDiagram",
  characterName: "Priya",
  city: "Paris",
  hint1: "Add the cents first: 75 + 60. What do you get?",
  hint2: "75 plus 60 is 135 cents — that's 1 dollar and 35 cents! Carry the dollar over.",
  explanation: "4.75 + 2.60 = 7.35. We carried 1 dollar from the cents column.",
  options: ["$6.35", "$7.25", "$7.35", "$8.35"],
  correctAnswerCents: 735,
}

// Q6 — Calculate Change
{
  id: "Q6_002",
  type: "change",
  world: 1,
  difficulty: 2,
  amountACents: 1000, amountBCents: 640, totalCents: 360,
  operation: "subtract",
  missingSlot: "change",
  questionText: "Mike pays 10 dollars for a mango snack that costs 6 dollars and 40 cents. How much change does he get back?",
  visual: "receipt",
  characterName: "Mike",
  city: "Nairobi",
  itemNames: ["mango snack"],
  hint1: "Start from 6 dollars 40 cents. How much more makes 10 dollars?",
  hint2: "6.40 + 0.60 = 7.00, then 7.00 + 3.00 = 10.00. So change is 3.60.",
  explanation: "10.00 − 6.40 = 3.60. Mike gets 3 dollars and 60 cents back.",
  options: ["$3.40", "$3.60", "$4.60", "$4.40"],
  correctAnswerCents: 360,
}

// Q9 — Two-Step Word Problem
{
  id: "Q9_005",
  type: "word_problem_two_step",
  world: 7,
  difficulty: 3,
  amountACents: 2000, amountBCents: 1250, amountCCents: 430, totalCents: 320,
  operation: "subtract",
  missingSlot: "total",
  questionText: "Mike has 20 dollars. He buys a hat for 12 dollars 50 cents and a scarf for 4 dollars 30 cents. How much money does he have left?",
  visual: "columnDiagram",
  characterName: "Mike",
  city: "New York",
  itemNames: ["hat", "scarf"],
  hint1: "First add the hat and scarf together: 12.50 + 4.30.",
  hint2: "12.50 + 4.30 = 16.80. Now subtract that from 20.00.",
  explanation: "12.50 + 4.30 = 16.80. 20.00 − 16.80 = 3.20. Mike has $3.20 left.",
  options: ["$2.20", "$3.20", "$4.20", "$7.50"],
  correctAnswerCents: 320,
}
```

═══════════════════════════════════════════════════════════════════════════════

## 6. Money Arithmetic & Visual Components

### 6.1 Integer-Cent Arithmetic Utility (`utils/money.js`)

```javascript
export function toCents(dollarString) {
  // "$4.25" → 425
  const cleaned = dollarString.replace('$', '');
  return Math.round(parseFloat(cleaned) * 100);
}

export function formatCents(cents) {
  // 425 → "$4.25"
  const dollars = Math.floor(Math.abs(cents) / 100);
  const remainder = Math.abs(cents) % 100;
  const sign = cents < 0 ? '-' : '';
  return `${sign}$${dollars}.${remainder.toString().padStart(2, '0')}`;
}

export function addCents(...amounts) {
  return amounts.reduce((sum, c) => sum + c, 0);
}

export function subtractCents(a, b) {
  return a - b;
}

export function requiresRegroup(centsA, centsB) {
  // True if the cents portions sum to >= 100 (addition) or a < b (subtraction borrow)
  return (centsA % 100) + (centsB % 100) >= 100;
}
```

### 6.2 `MoneyColumnDiagram.jsx` — Reusable SVG Component

```javascript
const MoneyColumnDiagram = ({
  amounts,          // array of cent values to add/subtract, e.g. [475, 260]
  operation,        // 'add' | 'subtract'
  missingSlot,      // 'total' | 'amountA' | 'amountB' | null
  animated = false,
  size = 'medium',
}) => {
  // Renders a two-column table: Dollars | Cents
  // Each amount is a row; a horizontal rule separates the operands from the result
  // A carried/borrowed "+1"/"−1" chip animates between the cents and dollars
  // columns when regrouping is required (requiresRegroup check)
  // Result row shows '?' in a dashed cell when missingSlot === 'total'
  return (
    <svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg"
         style={{ maxWidth: '100%', height: 'auto' }}>
      {/* Column headers: "Dollars" | "Cents" */}
      {/* One <g> row per amount, split into dollars/cents sub-cells */}
      {/* Operator symbol (+/−) rendered beside the last operand row */}
      {/* Divider line before the result row */}
      {/* Result row, or dashed '?' cell if missingSlot === 'total' */}
      {/* Regroup chip: animated group that slides from cents column to
          dollars column when animated && requiresRegroup(...) */}
    </svg>
  );
};
```

Animation variants:
- `animated=true` → CSS `regroupCarry` keyframe: the "+1"/"−1" chip slides
  from the cents column into the dollars column with a 400ms ease-out
- `shake` variant → CSS `shake` keyframe applied to the `<svg>` wrapper on wrong answer
- `bounce` variant → CSS `bounceIn` keyframe applied to the `<svg>` wrapper on correct answer

### 6.3 `PiggyBank.jsx` & `CoinNoteTray.jsx`

- `CoinNoteTray` renders draggable coin/note SVG assets (1¢, 5¢, 10¢, 25¢, $1,
  $5, $10, $20), each carrying a `valueCents` prop
- `PiggyBank` is a droppable zone; on drop, `runningTotalCents += valueCents`
  and a live formatted total (`formatCents`) displays above the bank
- Tap-to-select + tap-to-drop fallback provided for accessibility

═══════════════════════════════════════════════════════════════════════════════

## 7. Simulation Station Component Specs

### 7.1 `PiggyBankStation.jsx` — Station A (Concrete)

```javascript
const [targetCents, setTargetCents] = useState(getStationARound(state.simRound).targetCents);
const [runningTotalCents, setRunningTotalCents] = useState(0);
const [stage, setStage] = useState('build'); // 'build' | 'addMore' | 'complete'
```

**Interaction (Drag):**
- `CoinNoteTray` renders draggable assets; `PiggyBank` is the droppable zone
- `onDrop`: `runningTotalCents += valueCents`; live total updates
- When `runningTotalCents === targetCents`, stage advances to `addMore` with a
  second target ("Now add $1.20 more!")

**Interaction (Tap fallback):**
- Tap coin/note in tray → item glows (selected)
- Tap piggy bank → item value added to running total

**Completion Check:**
- `runningTotalCents === targetCents + secondTargetCents` → success
- Submit button appears only once at least one coin/note has been placed
- On success: mascot celebrates, ElevenLabs plays celebration audio
- On mismatch: shake + narration "So close! Check your coins again."

**Station A Rounds (4 rounds, randomised order):**
```javascript
[
  { targetCents: 250, secondTargetCents: 125, label: 'no_regroup' },
  { targetCents: 475, secondTargetCents: 260, label: 'regroup' },
  { targetCents: 890, secondTargetCents: -500, label: 'take_away' },
  { targetCents: 1530, secondTargetCents: -700, label: 'change_target' },
]
```

### 7.2 `ShopTillStation.jsx` — Station B (Pictorial)

```javascript
const [receipt, setReceipt] = useState(generateReceipt(round)); // { items: [{name, priceCents}], cityTheme }
const [columnState, setColumnState] = useState({}); // Tracks which price is placed in which column slot
const [stage, setStage] = useState('total');        // 'total' | 'change'
const [paymentCents, setPaymentCents] = useState(null);
```

**Receipt Generation (`generateReceipt`):**
- Creates 2–3 line items with a themed shop name matching the current world/city
- Prices randomised within the round's difficulty band

**Interaction:**
- Student drags each item's price into the correct column-diagram row,
  aligning the decimal point
- Taps "Add it up" → `MoneyColumnDiagram` animates the sum, showing a
  regroup-carry chip if `requiresRegroup` is true
- Stage 2 (`change`): given a payment note value, student enters the change
  using `MoneyNumberPad`

**Feedback:**
- Correct total/change → cash-register "cha-ching" animation + mascot happy
- Misaligned decimal column → highlight showing correct alignment
- Wrong change → hint reveals subtraction column with borrow-step animated

**Rounds (3 rounds per station):**
```javascript
[
  { items: 2, regroup: false, stage: 'total_only' },
  { items: 2, regroup: true, stage: 'total_and_change' },
  { items: 3, regroup: true, stage: 'total_and_change_hard' },
]
```

### 7.3 `MoneySentenceStation.jsx` — Station C (Abstract)

```javascript
const [problem, setProblem] = useState(getSentenceProblem(state.simRound));
// problem: { amountACents, amountBCents, totalCents, operation, missingSlot }
const [inputValue, setInputValue] = useState('');
const [showDiagram, setShowDiagram] = useState(false);
```

**Layout:**
```jsx
<div className="money-sentence-row">
  {missingSlot === 'amountA'
    ? <MoneyBlankInput value={inputValue} />
    : <span className="given-value">{formatCents(amountACents)}</span>}
  <span className="operator">{operation === 'add' ? '+' : '−'}</span>
  {missingSlot === 'amountB'
    ? <MoneyBlankInput value={inputValue} />
    : <span className="given-value">{formatCents(amountBCents)}</span>}
  <span className="equals">=</span>
  {missingSlot === 'total'
    ? <MoneyBlankInput value={inputValue} />
    : <span className="given-value">{formatCents(totalCents)}</span>}
</div>
<MoneyNumberPad value={inputValue} onChange={setInputValue} onSubmit={handleSubmit} />
<button onClick={() => setShowDiagram(!showDiagram)}>Show me the coins 🪙</button>
{showDiagram && (
  <MoneyColumnDiagram amounts={[amountACents, amountBCents]} operation={operation}
    missingSlot={missingSlot} animated />
)}
```

**Variants (rotated across 3 rounds):**
- Round 1: Find total → `$4.25 + $1.50 = ___`
- Round 2: Find missing addend → `$2.90 + ___ = $8.20`
- Round 3: Find difference/change → `$10.00 − $6.40 = ___`

ElevenLabs reads the full sentence aloud when displayed:
> "Four dollars twenty-five cents plus one dollar fifty cents equals what?
> Type the answer!"

═══════════════════════════════════════════════════════════════════════════════

## 8. Audio Pipeline (ElevenLabs — Matching `audio_generation_pipeline.md`)

### 8.1 Voice Configuration
- Voice Name: **Alice**
- Voice ID: `Xb7hH8MSUJpSbSDYk0k2`
- Model: `eleven_multilingual_v2`
- API Key Var: `VITE_ELEVENLABS_API_KEY` (in `.env.local`)

### 8.2 Speech Style Settings (per style type)

| Style | Stability | Similarity Boost | Style | Speaker Boost |
|---|---|---|---|---|
| `celebration` | 0.12 | 0.45 | 0.75 | ✅ |
| `encouragement` | 0.16 | 0.50 | 0.65 | ✅ |
| `question` | 0.20 | 0.55 | 0.55 | ✅ |
| `emphasis` | 0.16 | 0.50 | 0.60 | ✅ |
| `thinking` | 0.24 | 0.60 | 0.35 | ✅ |
| `statement` / `instruction` | 0.20 | 0.55 | 0.50 | ✅ |

### 8.3 Content Policy (Enforced at Build Time)
Audio is generated **only** for paragraph/body text and question text.
Titles, headings, and section labels are **never** added to the `phrases`
array in `generate_audio.js`. A lint check in the generation script should
warn if any string under ~4 words with no terminal punctuation is added,
flagging it as likely a title.

### 8.4 Offline Pre-generation Script (`scripts/generate_audio.js`)

```javascript
const phrases = [
  // Phase 1 — Wonder
  { text: "Sarah has five dollars and forty cents. She wants to buy a book for three dollars and seventy-five cents.", style: 'thinking' },
  { text: "Will she have enough money left over for a one dollar juice box?", style: 'question' },
  { text: "Let's find out how to add and subtract money like a pro!", style: 'encouragement' },

  // Phase 2 — Story Panels
  { text: "John lands in Tokyo and buys a rice bowl for four dollars and twenty-five cents, and a juice for one dollar and fifty cents.", style: 'statement' },
  { text: "How much did John spend altogether?", style: 'question' },
  { text: "Line up the decimals — cents under cents, dollars under dollars. Four dollars twenty-five cents plus one dollar fifty cents equals five dollars seventy-five cents.", style: 'emphasis' },
  { text: "Mike is in Nairobi with ten dollars. He buys a mango snack for six dollars and forty cents.", style: 'statement' },
  { text: "How much change does Mike get back?", style: 'question' },
  { text: "Ten dollars minus six dollars forty cents equals three dollars sixty cents. We borrow from the dollars to subtract the cents.", style: 'emphasis' },

  // Phase 3 — Simulation Instructions
  { text: "Drag the coins and notes into the piggy bank. Fill it up to three dollars and sixty-five cents!", style: 'instruction' },
  { text: "Now add one dollar and twenty cents more. What is your new total?", style: 'question' },
  { text: "Drag each price into the columns. Line up the dollars and the cents!", style: 'instruction' },
  { text: "Now fill in the missing amount. Four dollars twenty-five cents plus one dollar fifty cents equals what?", style: 'question' },

  // Phase 4 — Feedback
  { text: "Amazing! You counted every cent! You are a Money Master!", style: 'celebration' },
  { text: "Not quite! Let's line up the decimals again.", style: 'encouragement' },
  { text: "Watch me add it up! Can you follow along?", style: 'thinking' },

  // Phase 5 — Reflect
  { text: "What a journey around the world today! What would you buy with twenty dollars, and how much change would you get back?", style: 'thinking' },
  { text: "Lesson complete! You are a Global Money Tour Champion!", style: 'celebration' },

  // Badge unlocks
  { text: "Badge unlocked! You are a World Traveler!", style: 'celebration' },
  { text: "Badge unlocked! Money Builder! You completed all three stations!", style: 'celebration' },
  { text: "Badge unlocked! Money Master! You scored over eighty percent!", style: 'celebration' },
  { text: "Badge unlocked! Change Champion! You solved five change questions in a row!", style: 'celebration' },
];

// Script hits ElevenLabs API for each phrase, saves to public/assets/audio/
// Rate-limits at 500ms between API calls
// Auto-generates src/utils/audioMap.js mapping text → .mp3 path
```

### 8.5 Frontend Audio Engine (`src/hooks/useAudio.js`)

Mirrors the segment-helper design from `audio_generation_pipeline.md`
(Section 2D): `say()`, `ask()`, `cheer()`, `emphasize()`, `think()`,
`celebrate()`, `instruct()` — create styled narration segments consumed by
`narrate()`.

```javascript
const elevenLabsCache = new Map(); // In-memory; cleared on page refresh

export async function getAudioUrl(text, style = 'statement', apiKey) {
  // 1. Static map check (fastest path — audioMap.js exact-match lookup)
  if (audioMap[text]) return audioMap[text];

  // 2. Memory cache check
  const cacheKey = `${text}::${style}`;
  if (elevenLabsCache.has(cacheKey)) return elevenLabsCache.get(cacheKey);

  // 3. Dynamic generation (requires API key) — via /api/elevenlabs proxy
  if (!apiKey) return null; // Silent skip — no fallback
  const styleSettings = STYLE_SETTINGS[style] ?? STYLE_SETTINGS.statement;
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/Xb7hH8MSUJpSbSDYk0k2`,
    {
      method: 'POST',
      headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: styleSettings,
      }),
    }
  );
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  elevenLabsCache.set(cacheKey, url);
  return url;
}

let currentQueue = null; // Prevents overlapping playback

export async function narrate(segments, apiKey, onSegmentStart) {
  const myQueue = Symbol('queue');
  currentQueue = myQueue;
  for (let i = 0; i < segments.length; i++) {
    if (currentQueue !== myQueue) return; // Superseded by a newer narrate() call
    const { text, style } = segments[i];
    const url = await getAudioUrl(text, style, apiKey);
    if (i + 1 < segments.length) {
      getAudioUrl(segments[i + 1].text, segments[i + 1].style, apiKey); // eager preload
    }
    if (!url) continue; // Silent skip if no audio available
    if (onSegmentStart) onSegmentStart(i);
    await playAudio(url); // Resolves on 'ended' event
  }
}

export function stopNarration() {
  currentQueue = null;
}

async function playAudio(url) {
  return new Promise((resolve) => {
    const audio = new Audio(url);
    audio.onended = resolve;
    audio.onerror = resolve; // Silent fail — never block UX
    audio.play().catch(resolve);
  });
}
```

### 8.6 Audio Cleanup (`scripts/clean_audio.js`)
- Imports `audioMap.js` to determine all valid referenced `.mp3` paths
- Scans `public/assets/audio/` for all `.mp3` files
- Deletes any `.mp3` not present in `audioMap` (orphaned files)
- Run after any phrase deletion or text edit in `generate_audio.js`

### 8.7 Narration Synchronisation Rules (1:1 Parity)
**CRITICAL:** Every on-screen text string that is narrated must match
`narration.js` EXACTLY (same words, same punctuation, same capitalisation).
Any UI text change requires:
1. Update `generate_audio.js` phrases array
2. Re-run: `node scripts/generate_audio.js`
3. Update the corresponding text in the React UI component
4. Optionally run: `node scripts/clean_audio.js`

═══════════════════════════════════════════════════════════════════════════════

## 9. Randomisation Engine

### 9.1 Fisher-Yates Shuffle (`utils/shuffle.js`)

```javascript
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateSessionQuestions(bank) {
  const byType = {};
  bank.forEach(q => {
    if (!byType[q.type]) byType[q.type] = [];
    byType[q.type].push(q);
  });
  // Pick 10 from each type (shuffled), then shuffle the combined 100
  const selected = Object.values(byType)
    .flatMap(qs => shuffleArray(qs).slice(0, 10));
  return shuffleArray(selected);
}
```

### 9.2 Distractor Generation (`utils/scoring.js`)

```javascript
export function generateMoneyDistractors(correctCents, count = 3) {
  const distractors = new Set();
  // Plausible money-specific error offsets: off by 10c, off by $1, reversed digits
  const offsets = [-100, -10, 10, 100, -1, 1]; // cents
  shuffleArray(offsets).forEach(offset => {
    const d = correctCents + offset;
    if (d > 0 && d !== correctCents && distractors.size < count) distractors.add(d);
  });
  while (distractors.size < count) {
    const d = correctCents + (distractors.size + 1) * 5;
    if (d !== correctCents) distractors.add(d);
  }
  return shuffleArray([correctCents, ...distractors]).map(formatCents);
}
```

### 9.3 Session Persistence (24-hour resume)

```javascript
const SESSION_KEY = 'intellia_money_addsub_v1';

// On app mount: restore if within 24 hours
const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
if (saved && Date.now() - saved.timestamp < 86400000) {
  dispatch({ type: ACTIONS.RESTORE_SESSION, payload: saved });
}

// On every state change: persist progress
useEffect(() => {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    phase: state.phase,
    storyPanel: state.storyPanel,
    simStationsComplete: state.simStationsComplete,
    currentQuestion: state.currentQuestion,
    xp: state.xp,
    streak: state.streak,
    maxStreak: state.maxStreak,
    badges: state.badges,
    worldScores: state.worldScores,
    phaseComplete: state.phaseComplete,
    timestamp: Date.now(),
  }));
}, [state]);
```

═══════════════════════════════════════════════════════════════════════════════

## 10. Gamification Implementation

### 10.1 XP Calculation (`utils/scoring.js`)

```javascript
export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}
```

### 10.2 Coin-Star Rating (per world of 10 questions)

```javascript
export function calcCoinStars(correct, total = 10) {
  if (correct >= 9) return 3; // Gold: ≥90%
  if (correct >= 7) return 2; // Silver: ≥70%
  if (correct >= 5) return 1; // Bronze: ≥50% (world unlock gate)
  return 0; // Try again
}

export function canUnlockWorld(worldScore) {
  return worldScore !== null && worldScore >= 5;
}

export function calcTotalCoinStars(worldScores) {
  return worldScores.reduce((sum, ws) => sum + (ws !== null ? calcCoinStars(ws) : 0), 0);
}
```

### 10.3 Badge Engine (`utils/badgeEngine.js`)

```javascript
export const BADGES = [
  {
    id: 'world_traveler',
    label: '🏅 World Traveler',
    description: 'Complete Wonder and Story phases',
    condition: (s) => s.phaseComplete.wonder && s.phaseComplete.story,
  },
  {
    id: 'money_builder',
    label: '🥈 Money Builder',
    description: 'Complete all 3 Simulation stations',
    condition: (s) => s.simStationsComplete.every(Boolean),
  },
  {
    id: 'money_master',
    label: '🥇 Money Master',
    description: 'Score 80%+ in Play phase',
    condition: (s) => {
      const totalCorrect = s.worldScores.reduce((sum, ws) => sum + (ws || 0), 0);
      return totalCorrect >= 80;
    },
  },
  {
    id: 'perfect_purse',
    label: '💎 Perfect Purse',
    description: 'Score 10/10 in any world',
    condition: (s) => s.worldScores.some(ws => ws === 10),
  },
  {
    id: 'streak_star',
    label: '🔥 Streak Star',
    description: 'Achieve a streak of 10 consecutive correct answers',
    condition: (s) => s.maxStreak >= 10,
  },
  {
    id: 'full_journey',
    label: '🌟 Full Journey',
    description: 'Complete all 6 phases',
    condition: (s) => Object.values(s.phaseComplete).every(Boolean),
  },
  {
    id: 'change_champion',
    label: '🧮 Change Champion',
    description: 'Answer 5 change-making questions correctly',
    condition: (s) => (s.changeQuestionsCorrect || 0) >= 5,
  },
  {
    id: 'global_explorer',
    label: '🌍 Global Explorer',
    description: 'Complete a world in every one of the 10 cities',
    condition: (s) => s.worldScores.every(ws => ws !== null && ws >= 5),
  },
];

export function checkBadges(state) {
  return BADGES
    .filter(b => !state.badges.includes(b.id) && b.condition(state))
    .map(b => b.id);
}

// Call after every state update that could unlock a badge:
const newBadges = checkBadges(newState);
if (newBadges.length > 0) {
  dispatch({ type: ACTIONS.UNLOCK_BADGE, payload: newBadges });
  newBadges.forEach(id => {
    const badge = BADGES.find(b => b.id === id);
    narrate([{ text: badge.description, style: 'celebration' }], apiKey);
  });
}
```

### 10.4 Leaderboard Data Model (`components/gamification/Leaderboard.jsx`)

```typescript
interface LeaderboardEntry {
  displayName: string;   // e.g. "Sarah"
  countryCode: string;   // ISO 3166-1 alpha-2, e.g. "US", "IN", "KE" — used to render a flag icon
  xp: number;
}
```
Rendered as a ranked list, top entries highlighted; flags rendered via a
lightweight flag-icon set (SVG sprite), consistent with the existing
Intellia leaderboard pattern. No PII beyond a chosen display name and a
self-selected country is stored or transmitted.

═══════════════════════════════════════════════════════════════════════════════

## 11. CSS Animation Keyframes (matching `equal-tau.vercel.app` style)

```css
@keyframes bounceIn {
  0%   { transform: scale(0.3); opacity: 0; }
  50%  { transform: scale(1.05); opacity: 1; }
  70%  { transform: scale(0.9); }
  100% { transform: scale(1); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-6px); }
  80% { transform: translateX(6px); }
}

@keyframes floatUp {
  0%   { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-60px) scale(1.5); opacity: 0; }
}

@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(74, 144, 217, 0.4); }
  50%      { box-shadow: 0 0 0 12px rgba(74, 144, 217, 0); }
}

@keyframes celebrate {
  0%   { transform: rotate(-5deg) scale(1); }
  25%  { transform: rotate(5deg) scale(1.1); }
  50%  { transform: rotate(-3deg) scale(1.05); }
  75%  { transform: rotate(3deg) scale(1.1); }
  100% { transform: rotate(0deg) scale(1); }
}

@keyframes slideInUp {
  from { transform: translateY(30px); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}

@keyframes regroupCarry {
  /* Applied to the "+1"/"−1" chip moving between cents and dollars columns */
  0%   { transform: translate(0, 0) scale(1); opacity: 1; }
  60%  { transform: translate(-40px, -20px) scale(1.15); }
  100% { transform: translate(-80px, 0) scale(0.9); opacity: 0.9; }
}

@keyframes coinDrop {
  0%   { transform: translateY(-30px) scale(0.7); opacity: 0; }
  70%  { transform: translateY(4px) scale(1.05); opacity: 1; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
}

@keyframes cashRegister {
  0%   { transform: scale(1); }
  30%  { transform: scale(1.08) rotate(-2deg); }
  60%  { transform: scale(1.08) rotate(2deg); }
  100% { transform: scale(1) rotate(0deg); }
}

/* Stagger: each coin/note or column cell gets animation-delay: (index * 120ms) */
```

═══════════════════════════════════════════════════════════════════════════════

## 12. Component Prop Contracts

| Component | Props | Returns |
|---|---|---|
| `MoneyColumnDiagram` | `{ amounts, operation, missingSlot?, animated?, size? }` | SVG element (inline, responsive) |
| `PiggyBank` | `{ runningTotalCents, targetCents, onDrop, highlighted? }` | Droppable div with live total badge |
| `CoinNoteTray` | `{ denominations, onDragStart, onTap }` | Flex row of draggable/tappable coin/note assets |
| `MoneyNumberPad` | `{ max, value, onChange, onSubmit }` | Grid of digit buttons (min 44×44px) + decimal point + $/¢ toggle + backspace + submit |
| `Mascot` | `{ mood: 'idle'\|'happy'\|'thinking'\|'celebrating'\|'encouraging' }` | img/svg + CSS animation class mapped to mood |
| `QuestionRenderer` | `{ question: Question, onAnswer: (answerCents) => void, hints: number }` | Type-specific question component |
| `FeedbackOverlay` | `{ isCorrect: boolean, explanation?: string, xpEarned: number, onContinue: () => void }` | Animated modal overlay (bounceIn correct / shake wrong) |
| `WorldMap` | `{ worldScores: (number\|null)[], currentWorld: number, onSelectWorld: (i) => void }` | Horizontal scrollable world/city list with coin-star ratings and lock icons |
| `BadgePanel` | `{ badges: string[], newBadgeId?: string }` | Badge grid with unlock toast animation for `newBadgeId` |
| `Leaderboard` | `{ entries: LeaderboardEntry[], currentUserRank?: number }` | Ranked list with country-flag icons |

═══════════════════════════════════════════════════════════════════════════════

## 13. Performance Requirements

| Metric | Target |
|---|---|
| Initial load time | < 2 seconds (Vite production build) |
| Time to first meaningful paint | < 1 second |
| SVG animation frame rate | 60 fps |
| Memory usage | < 60 MB |
| Bundle size (gzipped) | < 600 KB |
| Lighthouse Performance score | ≥ 90 |
| Lighthouse Accessibility score | ≥ 90 |
| ElevenLabs pre-gen audio TTFB | 0ms (static `.mp3` assets) |
| ElevenLabs dynamic audio TTFB | < 2 seconds (API latency) |

═══════════════════════════════════════════════════════════════════════════════

## 14. Browser & Device Support

| Environment | Support Level |
|---|---|
| Chrome 110+ (desktop) | Full |
| Safari 15+ (iPad) | Full — primary classroom device |
| Firefox 110+ | Full |
| Edge 110+ | Full |
| Android Chrome | Full |
| iOS Safari 15+ | Full |
| IE 11 | Not supported |

Primary test device: iPad (768px, touch) — classroom use context.
Secondary: Desktop Chrome (1280px+).

═══════════════════════════════════════════════════════════════════════════════

**Document Version:** 1.0 | July 2026
**Product:** Intellia SG — Grade 3 Math, Lesson 6.3
**Reference UI:** `https://equal-tau.vercel.app/`
**Reference Repo:** `https://github.com/dsamyak/equal`
**Audio Pipeline Reference:** `audio_generation_pipeline.md` (Number Bonds / Counting of Numbers pipeline)
