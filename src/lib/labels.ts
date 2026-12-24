/* Names of roles, levels, work modes, contracts and cities in both languages. */
import type { Contract, Level, Locale, Mode, Offer, RoleId, Two } from './types';

export const ROLE_IDS: RoleId[] = ['frontend', 'backend', 'fullstack', 'mobile', 'devops', 'data', 'qa', 'security', 'design', 'pm'];
export const ROLES: Record<RoleId, Two> = {
  frontend: { en: 'Frontend', pl: 'Frontend' },
  backend: { en: 'Backend', pl: 'Backend' },
  fullstack: { en: 'Full stack', pl: 'Full stack' },
  mobile: { en: 'Mobile', pl: 'Aplikacje mobilne' },
  devops: { en: 'DevOps and cloud', pl: 'DevOps i chmura' },
  data: { en: 'Data and machine learning', pl: 'Dane i uczenie maszynowe' },
  qa: { en: 'Testing and QA', pl: 'Testy i QA' },
  security: { en: 'Security', pl: 'Bezpieczeństwo' },
  design: { en: 'UX and UI design', pl: 'Projektowanie UX i UI' },
  pm: { en: 'Project and product', pl: 'Projekt i produkt' },
};
export const LEVEL_IDS: Level[] = [1, 2, 3, 4];
export const LEVELS: Record<Level, Two> = { 1: { en: 'Junior', pl: 'Junior' }, 2: { en: 'Mid', pl: 'Mid' }, 3: { en: 'Senior', pl: 'Senior' }, 4: { en: 'Lead', pl: 'Lead' } };
export const MODE_IDS: Mode[] = ['remote', 'hybrid', 'office'];
export const MODES: Record<Mode, Two> = { remote: { en: 'Remote', pl: 'Zdalnie' }, hybrid: { en: 'Hybrid', pl: 'Hybrydowo' }, office: { en: 'In the office', pl: 'W biurze' } };
export const CONTRACT_IDS: Contract[] = ['b2b', 'uop'];
export const CONTRACTS: Record<Contract, Two> = { b2b: { en: 'B2B', pl: 'B2B' }, uop: { en: 'Employment contract', pl: 'Umowa o pracę' } };
export const CITIES: Record<string, Two> = {
  warsaw: { en: 'Warsaw', pl: 'Warszawa' }, krakow: { en: 'Kraków', pl: 'Kraków' }, wroclaw: { en: 'Wrocław', pl: 'Wrocław' },
  gdansk: { en: 'Gdańsk', pl: 'Gdańsk' }, poznan: { en: 'Poznań', pl: 'Poznań' }, lodz: { en: 'Łódź', pl: 'Łódź' },
  katowice: { en: 'Katowice', pl: 'Katowice' }, lublin: { en: 'Lublin', pl: 'Lublin' }, rzeszow: { en: 'Rzeszów', pl: 'Rzeszów' },
};
export const cityName = (id: string, locale: Locale) => CITIES[id]?.[locale] ?? id;

/** 21000 becomes 21 000 with a thin no-break gap that never wraps. */
export const money = (value: number) => String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
export const payRange = (pay: readonly [number, number]) => `${money(pay[0])}\u2013${money(pay[1])}`;
/** The highest amount an offer reaches, used to sort and to filter by pay. */
export const topPay = (offer: Offer) => Math.max(offer.b2b?.[1] ?? 0, offer.uop?.[1] ?? 0);

export function plural(count: number, locale: Locale, forms: { en: [string, string]; pl: [string, string, string] }): string {
  if (locale === 'en') return forms.en[count === 1 ? 0 : 1];
  const tens = count % 100;
  const ones = count % 10;
  if (count === 1) return forms.pl[0];
  return ones >= 2 && ones <= 4 && (tens < 12 || tens > 14) ? forms.pl[1] : forms.pl[2];
}
export const offersCount = (count: number, locale: Locale) => `${count} ${plural(count, locale, { en: ['offer', 'offers'], pl: ['oferta', 'oferty', 'ofert'] })}`;
export function daysAgo(days: number, locale: Locale): string {
  if (days <= 0) return locale === 'pl' ? 'dzisiaj' : 'today';
  if (days === 1) return locale === 'pl' ? 'wczoraj' : 'yesterday';
  return locale === 'pl' ? `${days} dni temu` : `${days} days ago`;
}
