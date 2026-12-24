/* Matching offers with skills: the score, the three columns of the board, similar offers and the hint about the next skill. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bestNextSkill, byMatch, lanes, matchOffer, similarOffers } from '@/lib/match';
import { OFFER_BY_ID, OFFERS } from '@/lib/offers';
import { EXAMPLE_SKILLS } from '@/lib/skills';

const example = new Set(EXAMPLE_SKILLS);

test('required skills weigh twice as much as welcome ones', () => {
  const offer = { must: ['react', 'typescript'], nice: ['git'] };
  assert.equal(matchOffer(offer, new Set(['react', 'typescript', 'git'])).score, 100);
  assert.equal(matchOffer(offer, new Set(['react'])).score, 40);
  assert.equal(matchOffer(offer, new Set(['git'])).score, 20);
  assert.deepEqual(matchOffer(offer, new Set(['react'])).missing, ['typescript']);
});

test('columns hold offers by the number of missing required skills', () => {
  const result = lanes(OFFERS, example);
  for (const [index, id] of (['fits', 'one', 'two'] as const).entries()) {
    assert.ok(result[id].length, `${id} is empty for the example set`);
    for (const offer of result[id]) assert.equal(matchOffer(offer, example).missing.length, index);
  }
  assert.deepEqual(lanes(OFFERS, new Set()), { fits: [], one: [], two: [] });
});

test('the hint counts exactly the offers that the skill would open', () => {
  const next = bestNextSkill(OFFERS, example)!;
  const before = lanes(OFFERS, example).fits.length;
  assert.equal(lanes(OFFERS, new Set([...example, next.id])).fits.length - before, next.opens);
  assert.equal(bestNextSkill(OFFERS, new Set()), null);
});

test('sorting by match keeps every offer and starts from the best one', () => {
  const sorted = byMatch(OFFERS, example);
  assert.equal(sorted.length, OFFERS.length);
  const scores = sorted.map((offer) => matchOffer(offer, example).score);
  assert.deepEqual(scores, [...scores].sort((a, b) => b - a));
});

test('similar offers never include the offer itself and share something with it', () => {
  for (const offer of OFFERS) {
    const near = similarOffers(offer, OFFERS, 4);
    assert.equal(near.length, 4);
    assert.ok(!near.includes(offer));
    assert.ok(near[0].role === offer.role || [...near[0].must, ...near[0].nice].some((id) => offer.must.includes(id) || offer.nice.includes(id)));
  }
  assert.ok(OFFER_BY_ID.size === OFFERS.length, 'offer ids repeat');
});
