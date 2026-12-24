/* The application tracker: moving entries, saving offers and refusing broken or unsafe files. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { daysBetween, moveEntry, newEntry, parseEntries, safeLink, toggleSaved, type Entry } from '@/lib/tracker';

const today = '2026-12-24';
const list: Entry[] = ['a', 'b', 'c'].map((id) => newEntry({ id, title: id, since: '2026-12-01' }));

test('a move to another column changes the date, a move inside one does not', () => {
  const moved = moveEntry(list, 'a', 'applied', null, today);
  assert.deepEqual(moved.map((entry) => entry.id), ['b', 'c', 'a']);
  assert.equal(moved[2].stage, 'applied');
  assert.equal(moved[2].since, today);
  const inside = moveEntry(list, 'c', 'saved', 'a', today);
  assert.deepEqual(inside.map((entry) => entry.id), ['c', 'a', 'b']);
  assert.equal(inside[0].since, '2026-12-01');
  assert.equal(moveEntry(list, 'missing', 'applied'), list);
  assert.equal(moveEntry(list, 'a', 'saved', 'a'), list);
});

test('saving is a switch, but never removes an application already sent', () => {
  const offer = { id: 'x', title: 'X', company: 'Y' };
  const saved = toggleSaved([], offer, today);
  assert.equal(saved.length, 1);
  assert.equal(toggleSaved(saved, offer, today).length, 0);
  const sent = moveEntry(saved, 'x', 'applied', null, today);
  assert.equal(toggleSaved(sent, offer, today), sent);
});

test('a damaged or hostile file gives only safe entries', () => {
  assert.deepEqual(parseEntries('text'), []);
  assert.deepEqual(parseEntries({ entries: 5 }), []);
  const [entry, ...others] = parseEntries({ entries: [
    { id: '1', title: 'Good', link: 'javascript:alert(1)', stage: 'king', next: 'tomorrow', since: 7, note: 'n'.repeat(5000) },
    { id: '1', title: 'Repeated' }, { id: '2' }, null, 3,
  ] });
  assert.equal(others.length, 0);
  assert.equal(entry.link, '');
  assert.equal(entry.stage, 'saved');
  assert.equal(entry.next, '');
  assert.equal(entry.note.length, 2000);
  assert.match(entry.since, /^\d{4}-\d{2}-\d{2}$/);
  assert.equal(safeLink('https://example.com/a'), 'https://example.com/a');
  assert.equal(safeLink('https://exa mple.com'), '');
});

test('days are counted on the calendar, also over a change of clocks', () => {
  assert.equal(daysBetween('2026-10-24', '2026-10-26'), 2);
  assert.equal(daysBetween('2026-12-24', '2026-12-20'), -4);
});
