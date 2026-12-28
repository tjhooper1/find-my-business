# Design decisions

Each entry: the decision, the alternatives, and the tradeoff accepted. Product-level decisions also live in SPEC.md §0. This file covers why the code looks the way it does, and **where it departs from the spec** (D13–D15).

## D1. Personality first, skills as an optional second lens

- **Decision:** everyone gets personality-based results. Skills are asked for only *after* results, on the page, through the match-mode switch. Fit (personality) and readiness (skills) stay separate numbers.
- **Alternatives:** ask for skills up front; blend both into one score.
- **Why:**
  - Asking for skills first anchors people to the career they want to leave, and adds friction before they're invested.
  - Separate scores are more honest than one blended number.
  - The "willing to learn" mode turns a skill gap into a next step (a course) instead of a disqualification.
- **Cost:** default results ignore skills, so someone with strong trade skills may need to switch modes to see that reflected.

## D2. A transparent distance model, not ML

- **Decision:** fit is a weighted RMS distance between the user's 16 traits and each business's hand-set `[target, weight]` pairs, mapped linearly to 0–100.
- **Alternatives:**
  - cosine similarity;
  - a learned model (no outcome data exists to train one);
  - an LLM ranking (not explainable or deterministic, and costs money per quiz).
- **Why:**
  - Every number traces back to a trait and a weight, so every match can be explained.
  - Tuning is editing a data row.
  - Distance handles "too much of a trait" better than cosine, which only compares direction.
- **Cost:** the catalog is a set of hypotheses; it's only as good as the targets (see LIMITATIONS).

## D3. Asymmetric penalties: capacities vs preferences

- **Decision:** each trait has an `overFactor`. For capacities (grit 0.3, steadiness 0.3, follow-through 0.4, hustle 0.4), being above the target costs little. For preferences (social energy 1.0, love of routine 1.0), overshooting costs as much as falling short.
- **Why:** with a symmetric distance, a very gritty person was penalized for a business that only "needs some grit". That's wrong: nobody fails at bookkeeping because they're too persistent. An introvert in a people-heavy job, or an extrovert in a solitary one, is a real mismatch in both directions.

## D4. "Implicit neutral" for traits a business doesn't list

- **Decision:** traits a business doesn't list are compared against 0.5 at weight 0.4.
- **Problem it fixes:** a business with three listed traits only compared those three, so it fit almost everyone and floated to the top of every list.
- **Cost:** a mild pull toward the middle for everyone. 0.4 was tuned by reading the persona output.

## D5. Hard constraints filter; soft ones re-rank

- **Decision:**
  - Budget, hours, in-person and physical rules are filters: those businesses go to **Not right now**, with reasons, and keep their fit score.
  - Time-to-revenue is soft: a warning plus a 0.85× rank.
- **Why:**
  - "You'd love this, but it needs $25k you don't have" is useful and honest information; hiding the business would lose it.
  - Revenue timing estimates are too rough to exclude anything on.

## D6. Explanations are generated from the same gaps that produced the score

- **Decision:** reasons and watch-outs come from the per-trait gaps in `traitFit`, rendered through fixed "you …" phrases in `dimensions.ts`. There are no free-text claims.
- **Why:** an explanation can't contradict the score. A test asserts that every top match has at least one reason.
- **Detail:** type pages show only matches that *have* a reason, because a high score with nothing to say about it reads as random.

## D7. Diversity cap: at most 2 per category in the top 5

- **Why:** without the cap, an analytical profile got five flavors of freelance tech. Users read that as "the quiz only knows one answer".
- **Cost:** the #5 result may have a lower fit than a hidden #6. The hidden ones appear in "Also worth a look".

## D8. Founder types use the same scoring as businesses

- **Decision:** the 12 archetypes are trait-target vectors scored with the same `traitFit`. The names (Puzzle Master, Dealmaker, Tinkerer…) are our own.
- **Alternatives:** MBTI or 16Personalities-style types (trademark issues, weak validity); a separate rule tree.
- **Why:** one model to tune and test. Type pages run the real matcher on a typical member, so a type page and a quiz result can't disagree.

## D9. Client-side engine, no backend, no accounts

- **Decision:** the engine is a pure TS package with no runtime dependencies. The quiz and results run entirely in the browser; progress is saved to localStorage.
- **Alternatives:** an API plus Postgres (SPEC §15 planned one); accounts.
- **Why:**
  - Instant results.
  - Works if anything server-side is degraded (SPEC §12).
  - Nothing sensitive is stored: personality and money answers never leave the device.
  - No database to run as a solo builder.
- **Cost:** results live on one device. There's no link to a person's own results (the share button links to the public founder-type page) and no way to email them (see D14).

## D10. Data as TypeScript, validated by tests

- **Decision:** the catalog, questions, archetypes, resources and guides are typed `.ts` files, checked by `data.test.ts` and `resources.test.ts` (ids, ranges, references).
- **Alternatives:** JSON/YAML validated with Zod (what SPEC §15 suggested); a CMS.
- **Why:**
  - The compiler catches typos in trait ids.
  - Changes are reviewable diffs.
  - It's one less dependency.
- **Cost:** non-developers can't edit content.

## D11. Persona regression suite as the calibration safety net

- **Decision:** 8 hand-written personas, each with an expected founder type, at least one expected business in its top 10, and some forbidden ones. A second test answers the actual quiz the way each persona would and checks that `computeProfile` recovers their traits within 0.2.
- **Why:** there's no ground truth. The suite stops tuning from silently breaking obvious cases, and the round-trip checks that the *questions* actually measure the traits.
- **Workflow:** edit targets → `npm run personas` (read it as a user would) → `npm test` → add a persona when a result is clearly right or wrong.

## D12. Monetization is structurally separate from matching

- **Decision:**
  - Resources are attached after matching (`match.ts` never imports them).
  - Ordering uses a hand-set `priority`, documented as "never derived from payout".
  - Every outbound link goes through `/go/[id]`, so a plain link can become an affiliate link by changing one URL, and every click is counted.
  - Affiliate links carry a disclosure badge, and there's a disclosure page.
- **Why:** recommendations bought by payout destroy trust (SPEC §9.4), and the FTC requires disclosure. Building the separation into the code is stronger than a policy.
- **Cost:** the "never payout" rule on `priority` is a convention, not something a test enforces.

## D13. SEO: a page per business and per type, but `noindex` until written

- **Decision:** all 111 business pages and 12 type pages are statically generated, but a business page is indexable only once a long-form guide has been written and reviewed. 10 have one so far.
- **Why:** Google penalizes thin, templated pages. Letting it index 100 near-empty pages risks the whole domain.

## D14. Departures from SPEC.md (deliberate deferrals)

The spec's MVP list includes these, but they aren't built:
- **Email capture and the emailed results link:** this means no database and no email provider, and it's also why results can't leave the device.
- **Funnel analytics:** there are only Vercel page views plus click logs.
- **Per-match "rate this" feedback:** this is the calibration mechanism the spec relies on.
- **Zod schemas** (see D10).

Be ready to say why. The honest reason is solo scope: content (the catalog and guides) was the long pole, and the spec itself says to "cut scope before pushing dates".

## D15. Ads removed

- **History:** the site briefly ran AdSense, which went against SPEC §9.2 ("skip ads at launch"). It had one labeled unit on business pages, none on the quiz, and non-personalized ads under Global Privacy Control.
- **Decision:** remove it entirely (loader, slots, `ads.txt`, and ad wording in the privacy policy, disclosure and About pages).
- **Why:** the units didn't fill, so they cost page weight, third-party cookies and privacy-policy obligations for no revenue. That's what the spec predicted below the traffic threshold.
- **Revisit:** at about 50k sessions a month, with a premium network and a proper consent banner.
