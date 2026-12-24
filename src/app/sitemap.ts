/* sitemap.xml: every page meant for search engines, in both languages. Invented offers are left out on purpose. */
import type { MetadataRoute } from 'next';
import { UPDATED } from '@/lib/meta';
import { ITEM_IDS } from '@/lib/pageMeta';
import { itemPair, PATHS, SITE, type Pair } from '@/lib/routes';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pairs: Pair[] = [...Object.values(PATHS), ...(['tech', 'role', 'guide'] as const).flatMap((kind) => ITEM_IDS[kind].map((id) => itemPair(kind, id)))];
  return pairs.flatMap((pair) => (['en', 'pl'] as const).map((locale) => ({
    url: SITE + pair[locale], lastModified: UPDATED, alternates: { languages: { en: SITE + pair.en, pl: SITE + pair.pl, 'x-default': SITE + pair.en } },
  })));
}
