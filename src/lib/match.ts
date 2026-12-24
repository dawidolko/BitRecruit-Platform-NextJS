/* Compares an offer with a set of skills: what is there, what is missing and how close they are. */
import type { Offer } from './types';

export interface Match { score: number; have: string[]; missing: string[]; extra: string[] }

/** Required skills weigh twice as much as welcome ones, because they decide about an invitation. */
export function matchOffer(offer: Pick<Offer, 'must' | 'nice'>, skills: ReadonlySet<string>): Match {
  const have = offer.must.filter((id) => skills.has(id));
  const missing = offer.must.filter((id) => !skills.has(id));
  const extra = offer.nice.filter((id) => skills.has(id));
  const all = offer.must.length * 2 + offer.nice.length;
  return { score: all ? Math.round(((have.length * 2 + extra.length) / all) * 100) : 0, have, missing, extra };
}

/** Best match first; equal matches go from the newest. */
export function byMatch(offers: Offer[], skills: ReadonlySet<string>): Offer[] {
  const score = new Map(offers.map((offer) => [offer.id, matchOffer(offer, skills)]));
  return [...offers].sort((a, b) => {
    const left = score.get(a.id)!;
    const right = score.get(b.id)!;
    return right.score - left.score || left.missing.length - right.missing.length || a.days - b.days || a.id.localeCompare(b.id);
  });
}

export type LaneId = 'fits' | 'one' | 'two';
/** The board on the home page: offers by the number of required skills somebody lacks. */
export function lanes(offers: Offer[], skills: ReadonlySet<string>): Record<LaneId, Offer[]> {
  const result: Record<LaneId, Offer[]> = { fits: [], one: [], two: [] };
  for (const offer of byMatch(offers, skills)) {
    const { have, missing } = matchOffer(offer, skills);
    if (!have.length) continue;
    if (missing.length === 0) result.fits.push(offer);
    else if (missing.length === 1) result.one.push(offer);
    else if (missing.length === 2) result.two.push(offer);
  }
  return result;
}

/** Offers most like the given one: shared skills first, then the same role and a near level. */
export function similarOffers(offer: Offer, offers: Offer[], count = 3): Offer[] {
  const own = new Set([...offer.must, ...offer.nice]);
  const near = (other: Offer) => {
    const shared = [...other.must, ...other.nice].filter((id) => own.has(id)).length;
    return shared * 2 + (other.role === offer.role ? 3 : 0) - Math.abs(other.level - offer.level);
  };
  return offers.filter((other) => other.id !== offer.id).sort((a, b) => near(b) - near(a) || a.days - b.days).slice(0, count);
}

/** The skill that would open the most offers now one step away. */
export function bestNextSkill(offers: Offer[], skills: ReadonlySet<string>): { id: string; opens: number } | null {
  const opens = new Map<string, number>();
  for (const offer of offers) {
    const { missing, have } = matchOffer(offer, skills);
    if (missing.length === 1 && have.length) opens.set(missing[0], (opens.get(missing[0]) ?? 0) + 1);
  }
  const [best] = [...opens].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return best ? { id: best[0], opens: best[1] } : null;
}
