# Architecture

## Data flow

```text
 Quiz (web/src/app/quiz) ── answers + constraints ──► localStorage "fmb:quiz:v1"
                                                            │
 Results page (client component) ◄──────────────────────────┘
   computeProfile(QUESTIONS, answers)        → Profile: 16 traits, each 0–1
   assignArchetype(profile)                  → primary + secondary founder type
   matchBusinesses(profile, constraints, {mode, skills})
        for each of 111 businesses:
          fitScore ─────────────► 0–100
          exclusionReasons ─────► budget / hours / in-person / physical → "not right now"
          slow revenue? ────────► warning, rank × 0.85
          readiness (skills) ───► rank × (0.6 + 0.4·readiness) in "fit+skills"
          explain(gaps) ────────► reasons ("You …") + watch-outs
        sort → diversity pass (≤ 2 per category in top 5) → top / alsoConsider / notRightNow
                                                            │
 Business pages (static) ◄─── link ─────────────────────────┘
   GUIDES[id] (30 written) · starterKit(business) · coursesForSkills(business.skills)
        │
        └─► /go/[id] ─► log {resource, affiliate, from-path} ─► 302 to partner URL
```

**Matching never sees resources.** `match.ts` doesn't import `resources.ts`. Starter kits are attached to a business on its page, after the user has been matched.

## Engine modules (`engine/src`)

| Module | Responsibility |
|---|---|
| `types.ts` | `DIMENSION_IDS` (16), Question, Business, Resource, Archetype, Match types |
| `data/dimensions.ts` | Name, description, `overFactor` and "you …" phrases per trait; skills taxonomy |
| `data/questions.ts` | 48 Likert + 12 scenario questions (interleaved), 5 constraint questions |
| `data/businesses.ts` | 111 businesses: `traits {dim: [target, weight]}`, cost/hours/months (draft), flags, skills |
| `data/archetypes.ts` | 12 founder types with trait targets, blind spots and advice |
| `data/resources.ts` | 58 tools/courses, each tagged with a need, stage, scope and priority |
| `data/guides.ts` | 30 long-form business write-ups (pages without one are `noindex`) |
| `profile.ts` | `computeProfile`: the weighted mean of the evidence per trait; 0.5 if there's none |
| `match.ts` | `traitFit`, `fitScore`, `exclusionReasons`, `readiness`, `matchBusinesses` |
| `archetype.ts` | `assignArchetype`, `archetypeGuide` (best fits, tough fits, related types) |
| `related.ts` | `similarBusinesses`, `suitedTypes` for the business pages, derived from the same trait targets |
| `resources.ts` | `starterKit` (one per need, in journey order), `coursesForSkills`, `resourceById` |

## The math

**Profile.**
- A Likert answer `a ∈ 1..5` becomes `(a−1)/4`, flipped for reverse-keyed items.
- A scenario option carries "signals", an implied 0–1 position on one or more traits.
- Each trait's score is the weighted mean of its evidence. A trait with no evidence gets 0.5.
- `confidence = min(1, evidenceWeight / 4)` is computed but not shown in the UI yet.

**Fit.** For every trait `d`:

```text
listed in business:   gap = user − target;  adjusted = gap > 0 ? gap·overFactor[d] : gap;  penalty += w·adjusted²
not listed:           penalty += 0.4·(user − 0.5)²          # "implicit neutral"
rms = sqrt(penalty / Σw);   fit = round(100 · max(0, 1 − rms/0.6))
```

- `overFactor < 1` makes a trait a *capacity*: grit has 0.3, so having more than the business needs barely hurts.
- `overFactor = 1` makes it a *preference*: social energy has 1.0, so too much hurts as much as too little.

**Hard constraints vs soft penalties.**
- Budget below the minimum startup cost, too few hours, or in-person/physical work the user ruled out → the business moves to **Not right now**, with the reasons.
- Slow time-to-revenue → a warning and rank × 0.85. The business stays visible.

**Modes.**
- `fit` ranks by fit.
- `fit+skills` multiplies the rank by `0.6 + 0.4·readiness`, where readiness is the share of required skills the user has (some = 0.6, strong = 1).
- `fit+learn` keeps fit order and lists the skill gaps, each linked to a course.

**Explanations.**
- A *reason* is a trait with weight ≥ 1 where the user is within 0.2 of the target, leans clearly (≥ 0.15 from neutral) and is on the same side as the target. The top 3 by weight × closeness are shown.
- A *watch-out* is a trait with weight ≥ 1 and an adjusted gap ≥ 0.25. The top 2 are shown.

**Diversity.** At most 2 of the top 5 come from one category. Businesses that miss the cut go to "Also worth a look".

**Founder types.** The same `traitFit` runs against 12 archetype target vectors. The best is the primary type; the runner-up is shown as "with a dash of".
- A type page treats a "typical member" (its targets, 0.5 elsewhere) as a profile and runs the real matcher on it.
- So type pages and quiz results can't disagree.

## Web (`web/src`)

- **Quiz:** a client component. It auto-advances 220 ms after a pick, accepts number-key answers and has Back. State lives in a `useSyncExternalStore` wrapper around localStorage that keeps working in memory if storage is blocked.
- **Results:** computed on the client from stored answers; nothing is sent to a server.
- **Static generation:** business and type pages are built at build time (`generateStaticParams`). Businesses without a guide are `noindex, follow`.
- **Outbound links:** every link goes through `/go/[id]`, which is `noindex`, `no-store`, logs a JSON line to Vercel's runtime logs, and redirects with a 302.
- **No ads.** AdSense was removed because units never filled. Affiliate links are the only revenue path.
- **Analytics:** Vercel Analytics (page views). There are no funnel events yet.
