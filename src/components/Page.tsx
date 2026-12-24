/* The frame of every page: skip link, header, main part, footer, messages. Also the small parts shared by content pages. */
import { PATHS, type PageKey, type Pair } from '@/lib/routes';
import type { Locale } from '@/lib/types';
import { UI } from '@/lib/ui';
import { Footer } from './Footer';
import { Header } from './Header';
import { Icon } from './ui/Icon';
import { Toaster } from './ui/Toast';

export function Page({ locale, active, pair, itemId, tool, data, children }: { locale: Locale; active?: PageKey; pair: Pair; itemId?: string; tool?: boolean; data?: Record<string, unknown>[]; children: React.ReactNode }) {
  const t = UI[locale];
  return (
    <>
      <a className="skip" href="#main-content">{t.skip}</a>
      <Header locale={locale} active={active} pair={pair} itemId={itemId} />
      <main id="main-content" tabIndex={-1} className={tool ? 'toolpage' : undefined}>{children}</main>
      <Footer locale={locale} />
      <Toaster updateText={t.update} updateAction={t.reload} />
      {data && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replaceAll('<', '\\u003c') }} />}
    </>
  );
}

export function Crumbs({ locale, trail }: { locale: Locale; trail: { name: string; path?: string }[] }) {
  return (
    <nav className="crumbs" aria-label={locale === 'pl' ? 'Okruszki' : 'Breadcrumbs'}>
      <ol><li><a href={PATHS.home[locale]}>{UI[locale].home}</a></li>{trail.map((item) => <li key={item.name}><Icon name="chevronRight" size={14} />{item.path ? <a href={item.path}>{item.name}</a> : <span aria-current="page">{item.name}</span>}</li>)}</ol>
    </nav>
  );
}

export function Faq({ locale, items }: { locale: Locale; items: [string, string][] }) {
  return <section className="faq" aria-labelledby="faq"><h2 id="faq">{UI[locale].faq}</h2><div>{items.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<Icon name="chevronDown" size={20} /></summary><p>{answer}</p></details>)}</div></section>;
}

/** A picture of the product in the theme of the page. */
export function Shot({ name, locale, alt, eager }: { name: string; locale: Locale; alt: string; eager?: boolean }) {
  return <span className="shot">{(['light', 'dark'] as const).map((theme) => <img key={theme} className={`on${theme}`} src={`/shots/${name}-${locale}-${theme}.webp`} alt={alt} width={1200} height={750} loading={eager ? 'eager' : 'lazy'} decoding="async" />)}</span>;
}
