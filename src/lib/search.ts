/* Search suggestions: compares without accents and case, and ranks whole-word starts above matches inside a word. */
import { COMPANIES } from './companies';
import { CITIES, ROLES, ROLE_IDS } from './labels';
import { labelOf, SKILLS } from './skills';
import type { Locale, Offer } from './types';

export const fold = (text: string) => text.toLowerCase().replaceAll('ł', 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const words = (text: string) => fold(text).split(/[\s,;/]+/).filter(Boolean);

export type SuggestionKind = 'skill' | 'role' | 'city' | 'company' | 'offer';
export interface Suggestion { kind: SuggestionKind; id: string; label: string; note?: string }

function rank(query: string, label: string, also = ''): number {
  const name = fold(label);
  if (name === query) return 5;
  if (name.startsWith(query)) return 4;
  if (words(also).includes(query)) return 4;
  if (words(name).some((word) => word.startsWith(query))) return 3;
  if (words(also).some((word) => word.startsWith(query))) return 2;
  return query.length > 2 && name.includes(query) ? 1 : 0;
}

export function suggest(query: string, offers: Offer[], locale: Locale, limit = 8): Suggestion[] {
  const q = fold(query.trim());
  if (!q) return [];
  const found: (Suggestion & { rank: number })[] = [];
  const add = (score: number, item: Suggestion) => { if (score) found.push({ ...item, rank: score }); };
  for (const skill of SKILLS.values()) add(rank(q, labelOf(skill, locale), `${skill.also ?? ''} ${skill.label}`), { kind: 'skill', id: skill.id, label: labelOf(skill, locale) });
  for (const id of ROLE_IDS) add(rank(q, ROLES[id][locale]), { kind: 'role', id, label: ROLES[id][locale] });
  for (const [id, name] of Object.entries(CITIES)) add(rank(q, name[locale], `${name.en} ${name.pl}`), { kind: 'city', id, label: name[locale] });
  for (const company of COMPANIES.values()) add(rank(q, company.name), { kind: 'company', id: company.id, label: company.name, note: company.about[locale] });
  for (const offer of offers) add(Math.max(0, rank(q, offer.title) - 1), { kind: 'offer', id: offer.id, label: offer.title, note: COMPANIES.get(offer.company)?.name });
  const order: SuggestionKind[] = ['skill', 'role', 'city', 'company', 'offer'];
  const best = found.sort((a, b) => b.rank - a.rank || order.indexOf(a.kind) - order.indexOf(b.kind) || a.label.length - b.label.length).slice(0, limit);
  // Shown in groups, so the list is put back in the order of kinds after the best ones are chosen.
  return best.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind)).map(({ kind, id, label, note }) => ({ kind, id, label, note }));
}
