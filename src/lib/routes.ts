/* Every address of the site in both languages, so links, the language switch, hreflang and the sitemap agree. */
import type { Locale, RoleId } from './types';

export const SITE = 'https://bitrecruit.dawidolko.pl';
export type PageKey = 'home' | 'offers' | 'compare' | 'tracker' | 'calculator' | 'techs' | 'roles' | 'guides' | 'about';
export type ItemKind = 'offer' | 'tech' | 'role' | 'guide';

export const PATHS: Record<PageKey, Record<Locale, string>> = {
  home: { en: '/', pl: '/pl/' },
  offers: { en: '/offers/', pl: '/pl/oferty/' },
  compare: { en: '/compare/', pl: '/pl/porownywarka-ofert/' },
  tracker: { en: '/job-application-tracker/', pl: '/pl/lista-aplikacji/' },
  calculator: { en: '/b2b-vs-employment-contract-poland/', pl: '/pl/kalkulator-b2b-uop/' },
  techs: { en: '/technologies/', pl: '/pl/technologie/' },
  roles: { en: '/it-roles/', pl: '/pl/zawody-it/' },
  guides: { en: '/guides/', pl: '/pl/poradniki/' },
  about: { en: '/about/', pl: '/pl/o-projekcie/' },
};
const PARENT: Record<ItemKind, PageKey> = { offer: 'offers', tech: 'techs', role: 'roles', guide: 'guides' };

export const TECH_IDS = ['javascript', 'typescript', 'react', 'angular', 'vue', 'nodejs', 'python', 'java', 'dotnet', 'go', 'php', 'sql'] as const;
export type TechId = (typeof TECH_IDS)[number];
export const GUIDE_IDS = ['advert', 'interview', 'first', 'negotiate'] as const;
export type GuideId = (typeof GUIDE_IDS)[number];

const ROLE_SLUGS: Record<RoleId, Record<Locale, string>> = {
  frontend: { en: 'frontend-developer', pl: 'frontend-developer' },
  backend: { en: 'backend-developer', pl: 'backend-developer' },
  fullstack: { en: 'full-stack-developer', pl: 'full-stack-developer' },
  mobile: { en: 'mobile-developer', pl: 'programista-aplikacji-mobilnych' },
  devops: { en: 'devops-engineer', pl: 'devops-engineer' },
  data: { en: 'data-scientist-data-engineer', pl: 'data-scientist-inzynier-danych' },
  qa: { en: 'software-tester', pl: 'tester-oprogramowania' },
  security: { en: 'cybersecurity-specialist', pl: 'specjalista-cyberbezpieczenstwa' },
  design: { en: 'ux-ui-designer', pl: 'projektant-ux-ui' },
  pm: { en: 'it-project-manager', pl: 'project-manager-it' },
};
const GUIDE_SLUGS: Record<GuideId, Record<Locale, string>> = {
  advert: { en: 'how-to-read-an-it-job-advert', pl: 'jak-czytac-ogloszenie-o-prace-it' },
  interview: { en: 'technical-interview', pl: 'rozmowa-techniczna-it' },
  first: { en: 'first-it-job-without-experience', pl: 'pierwsza-praca-w-it-bez-doswiadczenia' },
  negotiate: { en: 'it-salary-negotiation', pl: 'negocjowanie-wynagrodzenia-it' },
};

export function slugOf(kind: ItemKind, id: string, locale: Locale): string {
  if (kind === 'role') return ROLE_SLUGS[id as RoleId][locale];
  if (kind === 'guide') return GUIDE_SLUGS[id as GuideId][locale];
  return id;
}
export const itemPath = (kind: ItemKind, id: string, locale: Locale) => `${PATHS[PARENT[kind]][locale]}${slugOf(kind, id, locale)}/`;
export function idOfSlug(kind: 'role' | 'guide', slug: string, locale: Locale): string | undefined {
  const table: Record<string, Record<Locale, string>> = kind === 'role' ? ROLE_SLUGS : GUIDE_SLUGS;
  return Object.keys(table).find((id) => table[id][locale] === slug);
}

/** The same page in both languages. */
export type Pair = Record<Locale, string>;
export const pagePair = (key: PageKey): Pair => PATHS[key];
export const itemPair = (kind: ItemKind, id: string): Pair => ({ en: itemPath(kind, id, 'en'), pl: itemPath(kind, id, 'pl') });
