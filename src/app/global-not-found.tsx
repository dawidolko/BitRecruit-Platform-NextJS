/* The 404 page. GitHub Pages serves one file for every wrong address, so it speaks both languages. */
import type { Metadata } from 'next';
import { Page } from '@/components/Page';
import { LinkButton } from '@/components/ui/Button';
import { pagePair, PATHS } from '@/lib/routes';
import { UI } from '@/lib/ui';
import { Document, rootMetadata, rootViewport } from './shell';

export const metadata: Metadata = { ...rootMetadata, title: 'Page not found | BitRecruit', robots: { index: false, follow: true } };
export const viewport = rootViewport;

export default function NotFound() {
  return (
    <Document lang="en">
      <Page locale="en" pair={pagePair('home')}>
        <div className="wrap notfound">
          <h1>{UI.en.notFound}</h1><p>{UI.en.notFoundText}</p>
          <div className="row"><LinkButton look="main" size={44} href={PATHS.offers.en}>{UI.en.browse}</LinkButton><LinkButton size={44} href={PATHS.guides.en}>{UI.en.guides}</LinkButton></div>
          <div lang="pl"><h2>{UI.pl.notFound}</h2><p>{UI.pl.notFoundText}</p><div className="row"><LinkButton href={PATHS.offers.pl}>{UI.pl.browse}</LinkButton><LinkButton href={PATHS.guides.pl}>{UI.pl.guides}</LinkButton></div></div>
        </div>
      </Page>
    </Document>
  );
}
