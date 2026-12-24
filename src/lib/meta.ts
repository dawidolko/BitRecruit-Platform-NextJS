/* Page metadata and structured data. Sample offers never get JobPosting data, because they are not vacancies. */
import type { Metadata } from 'next';
import { SITE, type Pair } from './routes';
import type { Locale } from './types';

/** Date of the last change of the texts, shown on guides and used in the sitemap. */
export const UPDATED = '2026-12-24';
export const BRAND = ' | BitRecruit';
export const fullTitle = (title: string) => (title.length + BRAND.length < 60 ? title + BRAND : title);

export function pageMeta({ locale, pair, title, description, og, type = 'website', index = true }: { locale: Locale; pair: Pair; title: string; description: string; og: string; type?: 'website' | 'article'; index?: boolean }): Metadata {
  const image = { url: `/og/${og}-${locale}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title: fullTitle(title), description,
    alternates: { canonical: pair[locale], languages: { en: pair.en, pl: pair.pl, 'x-default': pair.en } },
    openGraph: { type, url: pair[locale], siteName: 'BitRecruit', title, description, locale: locale === 'pl' ? 'pl_PL' : 'en_GB', alternateLocale: locale === 'pl' ? 'en_GB' : 'pl_PL', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

type Json = Record<string, unknown>;
const author = { '@type': 'Person', name: 'Dawid Olko', url: 'https://dawidolko.pl' };
export const breadcrumbs = (items: { name: string; path: string }[]): Json => ({ '@type': 'BreadcrumbList', itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: SITE + item.path })) });
export const faqData = (faq: [string, string][]): Json => ({ '@type': 'FAQPage', mainEntity: faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) });
export const appData = (locale: Locale, name: string, description: string, path: string): Json => ({ '@type': 'WebApplication', name, description, url: SITE + path, inLanguage: locale, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', browserRequirements: 'JavaScript', isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'PLN' }, author });
export const articleData = (locale: Locale, headline: string, description: string, path: string, image: string): Json => ({ '@type': 'Article', headline, description, inLanguage: locale, mainEntityOfPage: SITE + path, image: SITE + image, dateModified: UPDATED, datePublished: UPDATED, author, publisher: author });
export const listData = (name: string, items: { name: string; path: string }[]): Json => ({ '@type': 'ItemList', name, itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: SITE + item.path })) });
export const siteData = (locale: Locale, description: string, path: string): Json => ({ '@type': 'WebSite', name: 'BitRecruit', url: SITE + path, inLanguage: locale, description, author });
