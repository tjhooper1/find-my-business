# Sidequest Biz

A quiz that suggests what kind of business you'd enjoy starting. You answer 60 questions about how you work, plus a few practical ones about budget, hours and timing. The site builds a 16-trait profile and matches it against a hand-built catalog of 111 business types. It ranks the matches and explains each one ("You enjoy digging into data and puzzles"), assigns one of 12 founder types, and links each business to a starter page.

Live at https://www.sidequestbiz.com. The repo and package names keep the old name, *Find My Business*.

```text
answers ─► profile (16 traits, 0–1) ─► fit vs every business ─► hard filters ─► rank + diversity ─► explained matches
           "who are you?"               "how well does it suit you?"  "can you start it now?"   "what to show"
```

The scoring is a small, pure TypeScript engine with no ML. It runs in the browser, so the quiz needs no backend, account or database.

## Quick start

Requires Node 20+.

```bash
npm install
npm run dev          # http://localhost:3000
npm test             # 320 engine tests: data validation, scoring, persona regression suite
npm run personas     # print each test persona's founder type and top matches with reasons
npm run build        # production build of the site (see "Verification status")
npm run lint -w web
npm run typecheck -w engine
```

## Layout

```text
engine/                   pure TS, zero runtime dependencies
  src/types.ts            16 dimension ids and every shared type
  src/profile.ts          answers → 0–1 score per trait (+ evidence confidence)
  src/match.ts            fit score, hard constraints, readiness, explanations, diversity
  src/archetype.ts        founder type assignment and type pages
  src/related.ts          similar businesses and suited founder types on business pages
  src/resources.ts        starter kits and courses (attached AFTER matching)
  src/data/               dimensions, 60 questions, 111 businesses, 12 archetypes,
                          58 resources, 30 long-form business guides
  tests/                  data, engine, archetype and resource tests; personas.ts
web/                      Next.js App Router + Tailwind
  src/app/quiz            one question per screen, saved in localStorage
  src/app/results         founder type, top 5, match modes, "not right now"
  src/app/businesses      browser with filters; one static page per business
  src/app/types           one static page per founder type
  src/app/go/[id]         outbound-link redirect + click log
  src/app/(legal)         privacy, terms, affiliate disclosure
SPEC.md                   product and technical spec (the "why")
docs/                     ARCHITECTURE, DECISIONS, LIMITATIONS, INTERVIEW_WALKTHROUGH
```

## How matching works

Matching happens in two steps, both in `engine/` and both run in the user's browser: **work out who the user is**, then **compare them to every business**.

### 1. Answers → a profile (`engine/src/profile.ts`)

The engine scores 16 traits (Curiosity, Social energy, Hustle, Hands-on…) from 0 to 1. They're defined in `engine/src/data/dimensions.ts`.

- **Rating questions** (1–5) measure one trait each. An answer becomes `(answer − 1) ÷ 4`, so 1 → 0 and 5 → 1. Some questions are **reversed** ("If it isn't broken, I don't change it" measures *low* curiosity), so their score is flipped to `1 − score`.
- **Scenario questions** ("A client emails at 9pm…") have options tagged with what they imply about one or more traits, for example `{ hands: 0.9, creat: 0.5 }`.
- **Each trait's score is the average of all its clues.** A trait with no answers defaults to 0.5 (neutral).

The result is the user's **profile**: 16 numbers between 0 and 1.

### 2. Profile → ranked businesses (`engine/src/match.ts`)

Each business in `engine/src/data/businesses.ts` lists the traits that matter for it, as **`[target, weight]`** pairs:

```ts
// Freelance software developer
traits: { analyt: [0.9, 3], extra: [0.25, 1.5], consc: [0.65, 1], hands: [0.1, 1], ... }
//        ideal score ↑   ↑ how much it matters (3 = defining, 2 = a lot, 1 = matters, 0.5 = a little)
```

For each business, `traitFit()` measures **how far the user is from the ideal, mostly on the traits that matter**:

1. **Gap per trait:** user score minus target.
2. **Overshoot discount:** for "capacity" traits like Grit or Follow-through, being *above* the target barely counts (nobody fails at bookkeeping by being too organized). For "preference" traits like Social energy, too much hurts as much as too little. Each trait's discount is its `overFactor` in `dimensions.ts`.
3. **Square and weight:** gaps are squared (so one big miss counts more than several small ones) and multiplied by the trait's weight.
4. **Unlisted traits count a little:** traits a business doesn't list are compared to neutral (0.5) at a low weight (0.4). Without this, businesses that list only a few traits would fit everyone.
5. **Average and convert:** the result becomes a "typical gap" (a weighted root-mean-square distance), which is mapped to a **0–100 fit score**. A gap of 0 is 100; a gap of 0.6 or more is 0.

Then `matchBusinesses()` builds the list the user sees:

- **Explanations:** `explain()` turns traits where the user is close to the target into reasons ("You enjoy digging into data and puzzles"), and big gaps into watch-outs. They come from the same gaps as the score, so they can't contradict it.
- **Hard constraints:** businesses that need more budget or hours than the user has, or in-person or physical work they ruled out, move to **"Not right now"** with the reason, instead of being hidden.
- **Soft penalty:** businesses that usually take longer to earn money than the user can wait get a warning and a 15% ranking drop.
- **Match modes:** *Fit + what I can do* boosts businesses where the user already has the skills; *Fit + willing to learn* keeps the fit order and lists the skill gaps.
- **Variety:** at most 2 of the top 5 come from one category. The rest go to "Also worth a look".

**Founder types** (`engine/src/archetype.ts`) use the same `traitFit()` against 12 archetype targets in `data/archetypes.ts`. The best fit is the user's type, and the runner-up is "with a dash of…".

**Affiliate links never affect matching.** `match.ts` doesn't import resources; starter kits are attached on the business page after matching.

### Changing how matches come out

- **To tune a business,** edit its `[target, weight]` pairs. **To tune the overall behavior,** edit the constants at the top of `match.ts` or a trait's `overFactor`.
- Run `npm run personas` and read each sample persona's top matches the way a user would.
- Run `npm test`. The persona suite (`engine/tests/personas.ts`) fails if an obvious match falls out of a persona's top 10 or a forbidden one gets in. When you see a result that's clearly right or wrong, add it there.

Remember that the targets are hand-written hypotheses, not measured data (see [LIMITATIONS](docs/LIMITATIONS.md)). The exact formulas are in [ARCHITECTURE](docs/ARCHITECTURE.md#the-math).

## Verification status (honest)

Checked on 2026-11-19:

- **Engine:** `npm test` passes 320 tests; `npm run typecheck -w engine` is clean.
  - Data integrity: unique ids, signals within 0–1, and every resource targets something that exists.
  - Scoring properties and constraint filtering.
  - 8 personas: each one gets its expected founder type and its expected (or forbidden) businesses in the top 10.
  - Quiz round-trip: the quiz recovers each persona's profile within 0.2 on every trait.
- **Lint:** `npm run lint -w web` is clean.
- **Build:** passes on Next.js 16.4.6 (`npm audit`: 0 vulnerabilities). This upgrade and the AdSense removal are merged to `main` and deployed (Vercel deploy succeeded).
- **Click-through** (headless Chrome, local production build): answered all 65 quiz questions → results with 5 matches; match modes; business, type and legal pages all return 200; `/go/[id]` returns 302 to the partner; no AdSense code in the HTML. The only console errors are 404s for `/_vercel/insights/script.js`, which only exists when deployed on Vercel.
- **Live site:** after the deploy, the home, privacy and coffee-cart pages contained no AdSense code, and `/ads.txt` returned 404. The full click-through was only done locally.
- **Not measured:**
  - Whether matches feel right to real people. The trait targets are hand-written hypotheses, and no beta ratings have been collected.
  - The website has no automated tests (only the engine does).

## Docs

- [Architecture](docs/ARCHITECTURE.md): modules, data flow, the math.
- [Decisions](docs/DECISIONS.md): choices, alternatives, tradeoffs, and where the build departs from SPEC.md.
- [Limitations](docs/LIMITATIONS.md): what it can't claim, and open risks.
- [Interview walkthrough](docs/INTERVIEW_WALKTHROUGH.md): demo script and likely questions.
- [SPEC.md](SPEC.md): the original product spec.
