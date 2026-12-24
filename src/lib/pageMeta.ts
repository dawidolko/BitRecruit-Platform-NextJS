/* Joins the texts of a page with its address: metadata, static addresses and the way back from an address to an id. */
import type { Metadata } from 'next';
import { GUIDES } from '@/content/guides';
import { PAGES } from '@/content/pages';
import { ROLES_EN } from '@/content/roles-en';
import { ROLES_PL } from '@/content/roles-pl';
import { TECHS_EN } from '@/content/techs-en';
import { TECHS_PL } from '@/content/techs-pl';
import { companyName } from './companies';
import { cityName, LEVELS, ROLE_IDS } from './labels';
import { pageMeta } from './meta';
import { OFFER_BY_ID, OFFERS } from './offers';
import { GUIDE_IDS, idOfSlug, itemPair, pagePair, slugOf, TECH_IDS, type GuideId, type ItemKind, type PageKey, type TechId } from './routes';
import { skillLabel } from './skills';
import type { Locale, RoleId } from './types';

export const ITEM_IDS: Record<ItemKind, readonly string[]> = { offer: OFFERS.map((offer) => offer.id), tech: TECH_IDS, role: ROLE_IDS, guide: GUIDE_IDS };
export const itemSlugs = (kind: ItemKind, locale: Locale) => ITEM_IDS[kind].map((id) => ({ slug: slugOf(kind, id, locale) }));
export const slugToId = (kind: ItemKind, slug: string, locale: Locale) => (kind === 'role' || kind === 'guide' ? idOfSlug(kind, slug, locale)! : slug);

export const mainMeta = (key: PageKey, locale: Locale): Metadata => pageMeta({ locale, pair: pagePair(key), og: key, title: PAGES[key][locale].title, description: PAGES[key][locale].description });

export function itemText(kind: ItemKind, id: string, locale: Locale): { title: string; description: string } {
  if (kind === 'tech') return (locale === 'en' ? TECHS_EN : TECHS_PL)[id as TechId];
  if (kind === 'role') return (locale === 'en' ? ROLES_EN : ROLES_PL)[id as RoleId];
  if (kind === 'guide') return GUIDES[id as GuideId][locale];
  const offer = OFFER_BY_ID.get(id)!;
  const where = cityName(offer.city, locale);
  const skills = offer.must.map((id) => skillLabel(id, locale)).join(', ');
  return {
    title: `${offer.title}, ${companyName(offer.company)}`,
    description: locale === 'en' ? `Example offer: ${LEVELS[offer.level].en} ${offer.title}, ${where}. Required: ${skills}. See the pay range and your match.` : `Przykładowa oferta: ${offer.title}, ${where}. Wymagane: ${skills}. Zobacz widełki i swoje dopasowanie.`,
  };
}
/** Pages of invented offers are kept out of search results, so nobody looking for work lands on a vacancy that does not exist. */
export const itemMeta = (kind: ItemKind, id: string, locale: Locale): Metadata =>
  pageMeta({ locale, pair: itemPair(kind, id), og: kind === 'offer' ? 'offers' : `${kind}-${id}`, ...pickText(itemText(kind, id, locale)), type: kind === 'offer' ? 'website' : 'article', index: kind !== 'offer' });
const pickText = ({ title, description }: { title: string; description: string }) => ({ title, description });
