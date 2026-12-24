/* The offer list: reading and writing the address, every filter, the counts next to options and the search field. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { activeCount, applyFilters, countOptions, NO_FILTERS, readFilters, writeFilters } from '@/lib/filters';
import { OFFERS } from '@/lib/offers';
import { fold, suggest } from '@/lib/search';

const none = new Set<string>();
const find = (part: Partial<typeof NO_FILTERS>) => applyFilters(OFFERS, { ...NO_FILTERS, ...part }, none);

test('an address survives a round trip', () => {
  const address = '?q=react%20remote&skill=react,typescript&role=frontend&level=2,3&mode=remote&contract=b2b&city=warsaw&pay=15000&sort=pay';
  const filters = readFilters(address);
  assert.equal(writeFilters(filters), address);
  assert.equal(activeCount(filters), 9);
  assert.equal(writeFilters(readFilters('')), '');
});

test('unknown values in an address are dropped', () => {
  const filters = readFilters('?skill=react,cobol,react&level=9&sort=magic&pay=-5&role=__proto__');
  assert.deepEqual(filters, { ...NO_FILTERS, skill: ['react'] });
  assert.equal(readFilters('?pay=999999').pay, 36000);
  assert.equal(readFilters('?pay=abc').pay, 0);
});

test('each filter keeps only what it says', () => {
  assert.ok(find({ role: ['qa'] }).every((offer) => offer.role === 'qa'));
  assert.ok(find({ level: [1, 4] }).every((offer) => offer.level === 1 || offer.level === 4));
  assert.ok(find({ contract: ['uop'] }).every((offer) => offer.uop));
  assert.ok(find({ skill: ['sql'] }).every((offer) => [...offer.must, ...offer.nice].includes('sql')));
  assert.ok(find({ pay: 20000, contract: ['uop'] }).every((offer) => offer.uop![1] >= 20000));
});

test('a city also gives remote work, unless the work mode is chosen', () => {
  const krakow = find({ city: ['krakow'] });
  assert.ok(krakow.some((offer) => offer.city !== 'krakow'));
  assert.ok(krakow.every((offer) => offer.city === 'krakow' || offer.mode === 'remote'));
  assert.ok(find({ city: ['krakow'], mode: ['hybrid'] }).every((offer) => offer.city === 'krakow' && offer.mode === 'hybrid'));
});

test('the number next to an option is the number of offers it gives', () => {
  for (const key of ['skill', 'role', 'level', 'mode', 'contract'] as const) {
    for (const [value, count] of countOptions(OFFERS, { ...NO_FILTERS, mode: key === 'mode' ? [] : ['remote'] }, key)) {
      const found = find({ mode: key === 'mode' ? [] : ['remote'], [key]: [key === 'level' ? Number(value) : value] });
      assert.equal(found.length, count, `${key} ${value}`);
    }
  }
});

test('search does not mix up skills whose names begin alike', () => {
  const java = find({ q: 'java' });
  assert.ok(java.length > 0);
  assert.ok(java.every((offer) => /\bjava\b/i.test(offer.title) || [...offer.must, ...offer.nice].some((id) => id === 'java')));
  assert.ok(find({ q: 'go' }).every((offer) => [...offer.must, ...offer.nice].includes('go')));
  assert.deepEqual(find({ q: 'krakow' }), find({ q: 'Kraków' }));
  assert.ok(find({ q: 'krakow' }).length > 0);
  assert.equal(find({ q: 'zzz' }).length, 0);
});

test('suggestions ignore accents, know other spellings and both languages', () => {
  assert.equal(fold('Łódź'), 'lodz');
  assert.equal(suggest('k8s', OFFERS, 'en')[0].id, 'kubernetes');
  assert.equal(suggest('postgres', OFFERS, 'en')[0].id, 'sql');
  assert.ok(suggest('wroclaw', OFFERS, 'pl').some((item) => item.kind === 'city' && item.label === 'Wrocław'));
  assert.equal(suggest('dostep', OFFERS, 'pl')[0].label, 'Dostępność');
  assert.deepEqual(suggest('  ', OFFERS, 'en'), []);
  assert.ok(suggest('e', OFFERS, 'en').length <= 8);
});
