/* The texts: both languages in step, lengths fit for search results, sound offers and no address used twice. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GUIDES } from '@/content/guides';
import { PAGES } from '@/content/pages';
import { ROLES_EN } from '@/content/roles-en';
import { ROLES_PL } from '@/content/roles-pl';
import { TECHS_EN } from '@/content/techs-en';
import { TECHS_PL } from '@/content/techs-pl';
import { COMPANIES } from '@/lib/companies';
import { CITIES } from '@/lib/labels';
import { OFFERS } from '@/lib/offers';
import { ITEM_IDS, itemText } from '@/lib/pageMeta';
import { fullTitle } from '@/lib/meta';
import { idOfSlug, itemPath, PATHS, slugOf, type ItemKind, type PageKey } from '@/lib/routes';
import { SKILLS } from '@/lib/skills';
import type { Locale } from '@/lib/types';
import { UI } from '@/lib/ui';

const LOCALES: Locale[] = ['en', 'pl'];
const KINDS: ItemKind[] = ['offer', 'tech', 'role', 'guide'];
const pages = LOCALES.flatMap((locale) => [
  ...(Object.keys(PATHS) as PageKey[]).map((key) => ({ path: PATHS[key][locale], ...PAGES[key][locale] })),
  ...KINDS.flatMap((kind) => ITEM_IDS[kind].map((id) => ({ path: itemPath(kind, id, locale), ...itemText(kind, id, locale) }))),
]);

test('titles and descriptions fit in search results and never repeat', () => {
  for (const page of pages) {
    assert.ok(fullTitle(page.title).length < 60, `${page.path} title: ${fullTitle(page.title).length}`);
    assert.ok(page.description.length < 155 && page.description.length > 60, `${page.path} description: ${page.description.length}`);
  }
  for (const field of ['title', 'description', 'path'] as const) {
    const seen = new Map<string, string>();
    for (const page of pages.filter((item) => field === 'path' || !item.path.includes('/offers/') && !item.path.includes('/oferty/'))) {
      assert.ok(!seen.has(page[field]), `${field} of ${page.path} is the same as of ${seen.get(page[field])}`);
      seen.set(page[field], page.path);
    }
  }
});

/** The shape of a text without its words, so that a missing paragraph in one language shows up. */
const shape = (value: unknown): unknown => (Array.isArray(value) ? value.map(shape) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)])) : typeof value);

test('Polish and English texts have the same parts', () => {
  assert.deepEqual(shape(UI.pl), shape(UI.en));
  assert.deepEqual(shape(TECHS_PL), shape(TECHS_EN));
  assert.deepEqual(shape(ROLES_PL), shape(ROLES_EN));
  for (const texts of [...Object.values(PAGES), ...Object.values(GUIDES)]) assert.deepEqual(shape(texts.pl), shape(texts.en));
});

test('no long dash in what visitors read', () => {
  const all = JSON.stringify([UI, PAGES, GUIDES, TECHS_EN, TECHS_PL, ROLES_EN, ROLES_PL, OFFERS]);
  assert.ok(!all.includes('\u2014'), all.slice(Math.max(0, all.indexOf('\u2014') - 60), all.indexOf('\u2014') + 20));
});

test('every offer points at things that exist and has sensible pay', () => {
  for (const offer of OFFERS) {
    assert.ok(COMPANIES.has(offer.company), offer.id);
    assert.ok(CITIES[offer.city], offer.id);
    assert.ok(offer.b2b || offer.uop, offer.id);
    for (const pay of [offer.b2b, offer.uop]) if (pay) assert.ok(pay[0] < pay[1], offer.id);
    for (const id of [...offer.must, ...offer.nice]) assert.ok(SKILLS.has(id), `${offer.id}: ${id}`);
    assert.equal(new Set([...offer.must, ...offer.nice]).size, offer.must.length + offer.nice.length, `${offer.id} repeats a skill`);
  }
});

test('an address leads back to its page', () => {
  for (const locale of LOCALES) for (const kind of ['role', 'guide'] as const) for (const id of ITEM_IDS[kind]) assert.equal(idOfSlug(kind, slugOf(kind, id, locale), locale), id);
});
