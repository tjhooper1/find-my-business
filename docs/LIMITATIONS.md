# Limitations

## What the results can and can't claim

- **The trait targets are unvalidated hypotheses.**
  - All 111 business vectors and 12 archetype vectors were written by hand.
  - No business owners have been profiled, and no "does this fit you?" ratings have been collected. The spec's calibration plan (beta ratings, an owner opt-in) isn't built.
  - The persona tests prove the engine is *consistent* with my intuitions, not that it's *right*.
- **The questions are self-authored**, not the IPIP item pool the spec recommended. Reliability (do repeat answers agree?) and validity (does it measure what it claims?) haven't been measured. A test shows the quiz can *recover* a profile from idealized answers; that's a sanity check, not psychometrics.
- **Self-report bias:** people overrate their own grit and sales comfort. The scenario questions reduce this but don't remove it.
- Fit scores look precise ("84%") but rest on rough targets. A 3–5 point difference between two businesses is noise.
- The site frames results as "for self-reflection, not professional advice" (Terms). Keep it that way.

## Data that needs work before it's trustworthy

- **Startup cost, hours per week and months to revenue are shown publicly but are marked as drafts in the code.** `data/businesses.ts` says: *"rough DRAFT estimates for matching and filtering only. Source them before publishing on any page."* They appear on business pages, result cards and the business browser.
  - SPEC §7.3 calls unsourced money claims an ethical and FTC problem.
  - Either source them, or label them clearly as rough estimates.
- **Guides:** only 10 of 111 businesses have a reviewed write-up. The other 101 pages are thin and kept out of search on purpose.
- **No review dates:** the catalog has no "last reviewed" date or owner fields yet (SPEC §7.3).

## Product gaps (vs SPEC.md)

- **Results stay on one device.** There's no email capture, emailed report, link to your own results or accounts. The share button only links to the public founder-type page. Clearing site data or switching devices loses them.
- No match feedback, no funnel analytics (only page views and outbound-click log lines), and no A/B testing.
- Constraints are coarse: five multiple-choice questions, with no location and no partial in-person flexibility.
- **Skills:** a self-rated none/some/strong level on a short list, with no link to O*NET.
- **Skipped constraint questions:** a skipped one becomes "no limit", which may surface businesses the user can't afford.

## Engineering risks

- **No automated tests for the website**, and no end-to-end test of quiz → results → business page → `/go/`.
- **Click tracking is `console.log` to Vercel runtime logs:** not queryable as analytics, and it expires with log retention.
- **Consent:** with ads removed, the site sets no cookies of its own. Affiliate partners may set cookies after a click, on their own sites.
- **Content rules aren't enforced by code:** the "never order by payout" rule on resource `priority` and the "no MLM/high-risk partners" policy are conventions and reviews.
- **Rendering cost:** the results page recomputes all 111 fits on every mode change. That's trivial today (well under a millisecond per business), but worth knowing if the catalog grows a lot.
