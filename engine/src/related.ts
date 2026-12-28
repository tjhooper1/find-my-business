import { archetypeProfile } from "./archetype";
import { ARCHETYPES } from "./data/archetypes";
import { BUSINESSES } from "./data/businesses";
import { DIMENSION_BY_ID } from "./data/dimensions";
import { fitScore } from "./match";
import { DIMENSION_IDS, type Archetype, type Business } from "./types";

/** Weight of a trait a business doesn't list, which counts as neutral (0.5). Mirrors match.ts. */
const UNLISTED_WEIGHT = 0.4;
/** Similarity points on top of 0–100 trait closeness: people compare businesses by kind of work too. */
const SAME_CATEGORY_BONUS = 12;
const SHARED_SKILL_BONUS = 5;
/** Keeps one category from filling the whole list. */
const MAX_FROM_CATEGORY = 3;
/** After the best type, only list others that also fit well: this score, and this close to the best. */
const TYPE_MIN_FIT = 65;
const TYPE_MAX_DROP = 15;

/** How alike two businesses are. Symmetric, unlike fit, because neither one is a person. */
function similarity(a: Business, b: Business): number {
  let sum = 0;
  let total = 0;
  for (const dim of DIMENSION_IDS) {
    const [ta, wa] = a.traits[dim] ?? [0.5, UNLISTED_WEIGHT];
    const [tb, wb] = b.traits[dim] ?? [0.5, UNLISTED_WEIGHT];
    const weight = (wa + wb) / 2;
    sum += weight * (ta - tb) ** 2;
    total += weight;
  }
  const closeness = 100 * (1 - Math.sqrt(sum / total));
  const sharedSkills = a.skills.filter((s) => b.skills.includes(s)).length;
  return (
    closeness +
    (a.category === b.category ? SAME_CATEGORY_BONUS : 0) +
    SHARED_SKILL_BONUS * sharedSkills +
    (a.mode === b.mode ? 2 : 0) -
    (a.physical === b.physical ? 0 : 5)
  );
}

export function similarBusinesses(business: Business, count = 4, catalog: Business[] = BUSINESSES): Business[] {
  const ranked = catalog
    .filter((b) => b.id !== business.id)
    .map((b) => ({ b, score: similarity(business, b) }))
    .sort((x, y) => y.score - x.score);

  const picked: Business[] = [];
  const perCategory = new Map<string, number>();
  for (const { b } of ranked) {
    if (picked.length >= count) break;
    const n = perCategory.get(b.category) ?? 0;
    if (n >= MAX_FROM_CATEGORY) continue;
    perCategory.set(b.category, n + 1);
    picked.push(b);
  }
  return picked;
}

export interface SuitedType {
  archetype: Archetype;
  fit: number;
  /** What the type and the business have in common, e.g. "love working with your hands". */
  shared: string[];
}

/** Founder types whose typical member fits this business best, scored like the quiz. */
export function suitedTypes(business: Business, count = 3, archetypes: Archetype[] = ARCHETYPES): SuitedType[] {
  const ranked = archetypes
    .map((archetype) => {
      const profile = archetypeProfile(archetype);
      const { fit } = fitScore(profile, business);
      const shared = DIMENSION_IDS.flatMap((dim) => {
        const ours = business.traits[dim];
        const theirs = archetype.traits[dim];
        if (!ours || !theirs || ours[1] < 1 || theirs[1] < 1) return [];
        const bothLean = Math.min(Math.abs(ours[0] - 0.5), Math.abs(theirs[0] - 0.5)) >= 0.1;
        if (!bothLean || ours[0] >= 0.5 !== theirs[0] >= 0.5) return [];
        const d = DIMENSION_BY_ID[dim];
        return [{ phrase: ours[0] >= 0.5 ? d.high : d.low, weight: ours[1] * theirs[1] }];
      })
        .sort((a, b) => b.weight - a.weight)
        .slice(0, 2)
        .map((s) => s.phrase);
      return { archetype, fit, shared };
    })
    // Only types we can explain; a high score with nothing in common reads as random.
    .filter((t) => t.shared.length > 0)
    .sort((a, b) => b.fit - a.fit);

  const best = ranked[0]?.fit ?? 0;
  return ranked.filter((t, i) => i === 0 || (t.fit >= TYPE_MIN_FIT && best - t.fit <= TYPE_MAX_DROP)).slice(0, count);
}
