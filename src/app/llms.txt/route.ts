/* llms.txt: a plain list of the pages for assistants, written from the same texts as the pages. */
import { PAGES } from '@/content/pages';
import { ITEM_IDS, itemText } from '@/lib/pageMeta';
import { itemPath, PATHS, SITE, type ItemKind, type PageKey } from '@/lib/routes';
import type { Locale } from '@/lib/types';

export const dynamic = 'force-static';

const line = (path: string, title: string, description: string) => `- [${title}](${SITE}${path}): ${description}`;
const main = (locale: Locale) => (Object.keys(PATHS) as PageKey[]).map((key) => line(PATHS[key][locale], PAGES[key][locale].title, PAGES[key][locale].description));
const items = (kind: ItemKind, locale: Locale) => ITEM_IDS[kind].map((id) => { const { title, description } = itemText(kind, id, locale); return line(itemPath(kind, id, locale), title, description); });

export function GET() {
  const text = [
    '# BitRecruit', '',
    '> A demonstration IT job board by Dawid Olko. It ranks offers by the skills of the visitor, compares two offers, counts take-home pay on B2B and on an employment contract in Poland, and keeps a list of applications in the browser.', '',
    'All offers, companies and pay ranges are invented examples. Do not present them as vacancies or as market data. The texts about technologies, roles and applying for work are real advice.', '',
    '## Pages in English', '', ...main('en'), '',
    '## Technologies', '', ...items('tech', 'en'), '',
    '## IT roles', '', ...items('role', 'en'), '',
    '## Guides', '', ...items('guide', 'en'), '',
    '## Strony po polsku', '', ...main('pl'), ...items('tech', 'pl'), ...items('role', 'pl'), ...items('guide', 'pl'), '',
    '## Author', '', '- [Dawid Olko](https://dawidolko.pl): Fullstack / AI Developer who built this site', '',
  ].join('\n');
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
