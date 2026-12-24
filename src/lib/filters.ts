/* The state of the offer list: how it is kept in the address, applied to the offers and counted. */
import { companyName } from './companies';
import { CITIES, CONTRACT_IDS, LEVEL_IDS, MODE_IDS, ROLES, ROLE_IDS, topPay } from './labels';
import { byMatch } from './match';
import { fold, words } from './search';
import { SKILLS } from './skills';
import type { Contract, Level, Mode, Offer, RoleId } from './types';

export type Sort = 'match' | 'new' | 'pay';
export const SORTS: Sort[] = ['match', 'new', 'pay'];
export interface Filters {
  q: string; skill: string[]; role: RoleId[]; level: Level[]; mode: Mode[]; contract: Contract[]; city: string[]; pay: number; sort: Sort;
}
export const NO_FILTERS: Filters = { q: '', skill: [], role: [], level: [], mode: [], contract: [], city: [], pay: 0, sort: 'match' };
export const PAY_MAX = 36000;
export const PAY_STEP = 1000;

const pick = <T extends string | number>(params: URLSearchParams, key: string, allowed: readonly T[]): T[] =>
  [...new Set((params.get(key) ?? '').split(','))].flatMap((raw) => allowed.filter((value) => String(value) === raw));

/** Unknown values in a shared or old address are dropped instead of giving an empty list. */
export function readFilters(search: string): Filters {
  const params = new URLSearchParams(search);
  const pay = Math.round(Number(params.get('pay')) / PAY_STEP) * PAY_STEP;
  return {
    q: (params.get('q') ?? '').slice(0, 80),
    skill: pick(params, 'skill', [...SKILLS.keys()]),
    role: pick(params, 'role', ROLE_IDS),
    level: pick(params, 'level', LEVEL_IDS),
    mode: pick(params, 'mode', MODE_IDS),
    contract: pick(params, 'contract', CONTRACT_IDS),
    city: pick(params, 'city', Object.keys(CITIES)),
    pay: pay > 0 ? Math.min(pay, PAY_MAX) : 0,
    sort: pick(params, 'sort', SORTS)[0] ?? 'match',
  };
}

export function writeFilters(filters: Filters): string {
  const parts: string[] = [];
  const add = (key: string, value: string) => { if (value) parts.push(`${key}=${encodeURIComponent(value).replaceAll('%2C', ',')}`); };
  add('q', filters.q.trim());
  for (const key of ['skill', 'role', 'level', 'mode', 'contract', 'city'] as const) add(key, filters[key].join(','));
  if (filters.pay) add('pay', String(filters.pay));
  if (filters.sort !== 'match') add('sort', filters.sort);
  return parts.length ? `?${parts.join('&')}` : '';
}

/** How many choices are active, for the badge on the phone. The text in the search field is not one of them. */
export const activeCount = (f: Filters) => f.skill.length + f.role.length + f.level.length + f.mode.length + f.contract.length + f.city.length + (f.pay ? 1 : 0);

const haystack = (offer: Offer) => fold([
  offer.title, companyName(offer.company), ROLES[offer.role].en, ROLES[offer.role].pl, CITIES[offer.city]?.en, CITIES[offer.city]?.pl,
  ...[...offer.must, ...offer.nice].map((id) => `${SKILLS.get(id)?.label} ${SKILLS.get(id)?.pl ?? ''} ${SKILLS.get(id)?.also ?? ''}`),
].join(' '));

/** A word that is a whole name of a skill has to match as a whole: "java" is not JavaScript and "go" is not Django. */
const NAMES = new Set([...SKILLS.values()].flatMap((skill) => words(`${skill.label} ${skill.also ?? ''}`)));
function says(text: string, wanted: string[]): boolean {
  const own = new Set(words(text));
  return wanted.every((word) => (NAMES.has(word) ? own.has(word) : text.includes(word)));
}

const highest = (offer: Offer, contracts: Contract[]) =>
  contracts.length ? Math.max(0, ...contracts.map((contract) => offer[contract]?.[1] ?? 0)) : topPay(offer);

export function applyFilters(offers: Offer[], f: Filters, skills: ReadonlySet<string>): Offer[] {
  const wanted = words(f.q);
  const found = offers.filter((offer) => {
    if (f.role.length && !f.role.includes(offer.role)) return false;
    if (f.level.length && !f.level.includes(offer.level)) return false;
    if (f.mode.length && !f.mode.includes(offer.mode)) return false;
    // Somebody who picks a city still wants remote work, which can be done from there.
    if (f.city.length && !f.city.includes(offer.city) && !(offer.mode === 'remote' && !f.mode.length)) return false;
    if (f.contract.length && !f.contract.some((contract) => offer[contract])) return false;
    if (f.skill.length && !f.skill.some((id) => offer.must.includes(id) || offer.nice.includes(id))) return false;
    if (f.pay && highest(offer, f.contract) < f.pay) return false;
    return !wanted.length || says(haystack(offer), wanted);
  });
  if (f.sort === 'pay') return found.sort((a, b) => highest(b, f.contract) - highest(a, f.contract) || a.days - b.days);
  if (f.sort === 'match' && skills.size) return byMatch(found, skills);
  return found.sort((a, b) => a.days - b.days || a.id.localeCompare(b.id));
}

/** How many offers each option of one group would leave, given all the other groups. */
export function countOptions(offers: Offer[], f: Filters, key: 'skill' | 'role' | 'level' | 'mode' | 'contract' | 'city'): Map<string, number> {
  const rest = applyFilters(offers, { ...f, [key]: [] }, new Set());
  const counts = new Map<string, number>();
  for (const offer of rest) {
    const values = key === 'skill' ? [...offer.must, ...offer.nice] : key === 'contract' ? CONTRACT_IDS.filter((id) => offer[id]) : [String(offer[key])];
    for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}
