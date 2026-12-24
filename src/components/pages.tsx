/* The pages of the site. Route files under src/app only choose the language and the subject. */
import { GUIDES } from '@/content/guides';
import { PAGES } from '@/content/pages';
import { ROLES_EN } from '@/content/roles-en';
import { ROLES_PL } from '@/content/roles-pl';
import { TECHS_EN } from '@/content/techs-en';
import { TECHS_PL } from '@/content/techs-pl';
import { companyName } from '@/lib/companies';
import { LEVELS, offersCount, payRange, ROLES, ROLE_IDS } from '@/lib/labels';
import { similarOffers } from '@/lib/match';
import { appData, articleData, breadcrumbs, faqData, listData, siteData, UPDATED } from '@/lib/meta';
import { OFFER_BY_ID, OFFERS } from '@/lib/offers';
import { GUIDE_IDS, itemPair, itemPath, pagePair, PATHS, TECH_IDS, type GuideId, type TechId } from '@/lib/routes';
import { skillLabel } from '@/lib/skills';
import type { Level, Locale, Offer, RoleId } from '@/lib/types';
import { PLN, UI } from '@/lib/ui';
import { Board } from './Board';
import { Calculator } from './Calculator';
import { CompareApp } from './CompareApp';
import { TechIcon } from './marks';
import { ROLE_ICONS, TOOLS } from './nav';
import { OfferDetail } from './OfferDetail';
import { OfferList } from './OfferList';
import { OffersApp } from './OffersApp';
import { Crumbs, Faq, Page, Shot } from './Page';
import { TrackerApp } from './TrackerApp';
import { LinkButton } from './ui/Button';
import { Icon } from './ui/Icon';

const TECHS = { en: TECHS_EN, pl: TECHS_PL };
const ROLE_TEXTS = { en: ROLES_EN, pl: ROLES_PL };
const withSkill = (id: string) => OFFERS.filter((offer) => offer.must.includes(id) || offer.nice.includes(id));
const withRole = (id: RoleId) => OFFERS.filter((offer) => offer.role === id);
const newest = (offers: Offer[]) => [...offers].sort((a, b) => a.days - b.days);

function Sections({ items }: { items?: { h: string; p: string[] }[] }) {
  return items?.map((section) => <section key={section.h}><h2>{section.h}</h2>{section.p.map((text) => <p key={text}>{text}</p>)}</section>);
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const text = PAGES.home[locale];
  return (
    <Page locale={locale} active="home" pair={pagePair('home')} data={[siteData(locale, text.description, PATHS.home[locale]), faqData(text.faq!)]}>
      <div className="hero"><div className="wrap"><h1>{text.h1}</h1><p>{text.lead}</p></div></div>
      <div className="wrap boardwrap"><Board locale={locale} /></div>

      <section className="wrap band toolsband" aria-labelledby="h-tools">
        <h2 id="h-tools">{text.sections![0].h}</h2>
        <div className="toolgrid">
          {TOOLS.map(([key, icon]) => (
            <a key={key} className={`toolcard ${key}`} href={PATHS[key][locale]}>
              <div><h3><Icon name={icon} size={22} />{t[key]}</h3><p>{PAGES[key][locale].lead}</p></div>
              <Shot name={key} locale={locale} alt="" />
            </a>
          ))}
        </div>
      </section>

      <section className="wrap band explore" aria-labelledby="h-explore">
        <h2 id="h-explore">{text.sections![1].h}</h2>
        <div className="explorecols">
          <div><h3>{t.techs}</h3><ul className="techgrid">{TECH_IDS.map((id) => <li key={id}><a href={itemPath('tech', id, locale)}><TechIcon id={id} size={28} /><span>{skillLabel(id, locale)}</span></a></li>)}</ul></div>
          <div><h3>{t.roles}</h3><ul className="rolelist">{ROLE_IDS.map((id) => <li key={id}><a href={itemPath('role', id, locale)}><Icon name={ROLE_ICONS[id]} size={20} />{ROLES[id][locale]}</a></li>)}</ul></div>
          <div><h3>{t.guides}</h3><ul className="guidelist">{GUIDE_IDS.map((id) => <li key={id}><a href={itemPath('guide', id, locale)}><strong>{GUIDES[id][locale].short}</strong><span>{GUIDES[id][locale].lead}</span></a></li>)}</ul></div>
        </div>
      </section>
      <div className="wrap band"><Faq locale={locale} items={text.faq!} /></div>
    </Page>
  );
}

export function OffersPage({ locale }: { locale: Locale }) {
  const text = PAGES.offers[locale];
  const items = newest(OFFERS).map((offer) => ({ name: `${offer.title}, ${companyName(offer.company)}`, path: itemPath('offer', offer.id, locale) }));
  return (
    <Page locale={locale} active="offers" pair={pagePair('offers')} tool data={[breadcrumbs([{ name: UI[locale].home, path: PATHS.home[locale] }, { name: UI[locale].offers, path: PATHS.offers[locale] }]), appData(locale, 'BitRecruit', text.description, PATHS.offers[locale])]}>
      <div className="wrap toolhead tight"><h1>{text.h1}</h1></div>
      <OffersApp locale={locale} />
      <noscript><div className="wrap"><ul className="dots">{items.map((item) => <li key={item.path}><a href={item.path}>{item.name}</a></li>)}</ul></div></noscript>
    </Page>
  );
}

export function OfferPage({ locale, id }: { locale: Locale; id: string }) {
  const t = UI[locale];
  const offer = OFFER_BY_ID.get(id)!;
  const techs = [...offer.must, ...offer.nice].filter((skill): skill is TechId => (TECH_IDS as readonly string[]).includes(skill)).slice(0, 4);
  return (
    <Page locale={locale} active="offers" itemId={id} pair={itemPair('offer', id)} data={[breadcrumbs([{ name: t.home, path: PATHS.home[locale] }, { name: t.offers, path: PATHS.offers[locale] }, { name: offer.title, path: itemPath('offer', id, locale) }])]}>
      <div className="wrap offerpage">
        <Crumbs locale={locale} trail={[{ name: t.offers, path: PATHS.offers[locale] }, { name: offer.title }]} />
        <div className="offercols">
          <OfferDetail offer={offer} locale={locale} page />
          <aside aria-label={t.similar}>
            <h2>{t.similar}</h2><OfferList locale={locale} ids={similarOffers(offer, OFFERS, 4).map((item) => item.id)} />
            <h2>{t.related}</h2>
            <ul className="linklist"><li><a href={itemPath('role', offer.role, locale)}><Icon name={ROLE_ICONS[offer.role]} size={20} />{ROLES[offer.role][locale]}</a></li>{techs.map((skill) => <li key={skill}><a href={itemPath('tech', skill, locale)}><TechIcon id={skill} size={22} />{skillLabel(skill, locale)}</a></li>)}</ul>
          </aside>
        </div>
      </div>
    </Page>
  );
}

export function ToolPage({ locale, tool }: { locale: Locale; tool: 'compare' | 'tracker' | 'calculator' }) {
  const t = UI[locale];
  const text = PAGES[tool][locale];
  const path = PATHS[tool][locale];
  const others = TOOLS.filter(([key]) => key !== tool);
  const App = { compare: CompareApp, tracker: TrackerApp, calculator: Calculator }[tool];
  return (
    <Page locale={locale} active={tool} pair={pagePair(tool)} tool data={[appData(locale, text.h1, text.description, path), breadcrumbs([{ name: t.home, path: PATHS.home[locale] }, { name: t[tool], path }]), faqData(text.faq!)]}>
      <div className="wrap toolhead"><h1>{text.h1}</h1><p>{text.lead}</p></div>
      <div className="wrap toolbody"><App locale={locale} /></div>
      <div className="wrap reading band"><div className="prose"><Sections items={text.sections} /></div>
        <aside className="nexttools" aria-label={t.tools}><h2>{t.tools}</h2><ul className="linklist">{others.map(([key, icon]) => <li key={key}><a href={PATHS[key][locale]}><Icon name={icon} size={20} />{t[key]}</a></li>)}<li><a href={itemPath('guide', tool === 'tracker' ? 'interview' : 'negotiate', locale)}><Icon name="books" size={20} />{GUIDES[tool === 'tracker' ? 'interview' : 'negotiate'][locale].short}</a></li></ul></aside>
      </div>
      <div className="wrap band"><Faq locale={locale} items={text.faq!} /></div>
    </Page>
  );
}

/** Pay ranges of the sample offers as bars on one scale, with the numbers written next to them. */
function RangeChart({ offers, locale }: { offers: Offer[]; locale: Locale }) {
  const t = UI[locale];
  const rows = ([['b2b', t.b2bRange], ['uop', t.uopRange]] as const).flatMap(([contract, label]) => ([1, 2, 3, 4] as Level[]).flatMap((level) => {
    const pays = offers.filter((offer) => offer.level === level).flatMap((offer) => (offer[contract] ? [offer[contract]] : []));
    return pays.length ? [{ contract, label, level, from: Math.min(...pays.map((pay) => pay[0])), to: Math.max(...pays.map((pay) => pay[1])) }] : [];
  }));
  const top = Math.max(...rows.map((row) => row.to));
  return (
    <figure className="ranges">
      {(['b2b', 'uop'] as const).map((contract) => {
        const own = rows.filter((row) => row.contract === contract);
        return own.length ? <div key={contract}><h2>{own[0].label}</h2>{own.map((row) => (
          <div key={row.level} className="rangerow"><span>{LEVELS[row.level][locale]}</span><span className="track" aria-hidden="true"><i className={contract} style={{ left: `${(row.from / top) * 100}%`, width: `${((row.to - row.from) / top) * 100}%` }} /></span><strong className="num">{payRange([row.from, row.to])} {PLN[locale]}</strong></div>
        ))}</div> : null;
      })}
      <figcaption>{t.rangeNote}</figcaption>
    </figure>
  );
}

function Pairs({ offers, own, locale }: { offers: Offer[]; own?: string; locale: Locale }) {
  const counts = new Map<string, number>();
  for (const offer of offers) for (const id of [...offer.must, ...offer.nice]) if (id !== own) counts.set(id, (counts.get(id) ?? 0) + 1);
  const list = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 8);
  return <ul className="pairlist">{list.map(([id, count]) => { const body = <><TechIcon id={id} size={24} /><span>{skillLabel(id, locale)}</span><span className="count">{offersCount(count, locale)}</span></>; return <li key={id}>{(TECH_IDS as readonly string[]).includes(id) ? <a href={itemPath('tech', id, locale)}>{body}</a> : <span>{body}</span>}</li>; })}</ul>;
}

export function TopicPage({ locale, kind, id }: { locale: Locale; kind: 'tech' | 'role'; id: string }) {
  const t = UI[locale];
  const text = kind === 'tech' ? TECHS[locale][id as TechId] : ROLE_TEXTS[locale][id as RoleId];
  const name = kind === 'tech' ? skillLabel(id, locale) : ROLES[id as RoleId][locale];
  const offers = newest(kind === 'tech' ? withSkill(id) : withRole(id as RoleId));
  const parent = kind === 'tech' ? 'techs' : 'roles';
  const path = itemPath(kind, id, locale);
  const board = `${PATHS.offers[locale]}?${kind === 'tech' ? 'skill' : 'role'}=${id}`;
  const siblings = kind === 'tech'
    ? [...new Set(offers.map((offer) => offer.role))].slice(0, 4).map((role) => ({ href: itemPath('role', role, locale), icon: <Icon name={ROLE_ICONS[role]} size={20} />, label: ROLES[role][locale] }))
    : TECH_IDS.filter((tech) => offers.some((offer) => offer.must.includes(tech))).slice(0, 5).map((tech) => ({ href: itemPath('tech', tech, locale), icon: <TechIcon id={tech} size={22} />, label: skillLabel(tech, locale) }));
  return (
    <Page locale={locale} active={parent} itemId={id} pair={itemPair(kind, id)} data={[articleData(locale, text.h1, text.description, path, `/og/${kind}-${id}-${locale}.jpg`), breadcrumbs([{ name: t.home, path: PATHS.home[locale] }, { name: t[parent], path: PATHS[parent][locale] }, { name, path }]), faqData([...text.questions, ...text.faq])]}>
      <div className="wrap topichead">
        <Crumbs locale={locale} trail={[{ name: t[parent], path: PATHS[parent][locale] }, { name }]} />
        <div className="topictitle">{kind === 'tech' ? <TechIcon id={id} size={56} /> : <span className="roleicon"><Icon name={ROLE_ICONS[id as RoleId]} size={30} /></span>}<h1>{text.h1}</h1></div>
        <div className="topicintro">
          <div>{text.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="row"><LinkButton look="main" size={44} href={board} after="arrowRight">{t.openInBoard}: {offers.length}</LinkButton></div></div>
          <RangeChart offers={offers} locale={locale} />
        </div>
      </div>
      <div className="wrap reading">
        <article className="prose">
          <section><h2>{t.levelTable}</h2><div className="tablebox"><table><thead><tr><th scope="col">{t.level}</th><th scope="col">{t.knows}</th><th scope="col">{t.shows}</th></tr></thead><tbody>{text.levels.map(([knows, shows], index) => <tr key={knows}><th scope="row">{LEVELS[(index + 1) as Level][locale]}</th><td data-label={t.knows}>{knows}</td><td data-label={t.shows}>{shows}</td></tr>)}</tbody></table></div></section>
          <section><h2>{t.interviewQ}</h2><dl className="qa">{text.questions.map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}</dl></section>
          <section><h2>{t.readAdvert}</h2><p>{text.advert}</p></section>
          <section className="projectbox"><h2>{t.project}</h2><p>{text.project}</p></section>
        </article>
        <aside className="topicside">
          <section><h2>{t.goesWith}</h2><p className="hint">{t.goesWithNote}</p><Pairs offers={offers} own={kind === 'tech' ? id : undefined} locale={locale} /></section>
          <section><h2>{t.related}</h2><ul className="linklist">{siblings.map((item) => <li key={item.href}><a href={item.href}>{item.icon}{item.label}</a></li>)}<li><a href={itemPath('guide', 'advert', locale)}><Icon name="books" size={20} />{GUIDES.advert[locale].short}</a></li><li><a href={itemPath('guide', 'interview', locale)}><Icon name="books" size={20} />{GUIDES.interview[locale].short}</a></li></ul></section>
        </aside>
      </div>
      <section className="wrap band" aria-labelledby="topic-offers">
        <h2 id="topic-offers">{t.offersWith(name)}</h2>
        <OfferList locale={locale} ids={offers.slice(0, 3).map((offer) => offer.id)} tiles />
      </section>
      <div className="wrap band"><Faq locale={locale} items={text.faq} /></div>
    </Page>
  );
}

export function IndexPage({ locale, kind }: { locale: Locale; kind: 'techs' | 'roles' | 'guides' }) {
  const t = UI[locale];
  const text = PAGES[kind][locale];
  const items = kind === 'techs'
    ? TECH_IDS.map((id) => ({ id, path: itemPath('tech', id, locale), name: skillLabel(id, locale), icon: <TechIcon id={id} size={40} />, text: TECHS[locale][id].intro[0], count: withSkill(id).length }))
    : kind === 'roles'
      ? ROLE_IDS.map((id) => ({ id, path: itemPath('role', id, locale), name: ROLES[id][locale], icon: <span className="roleicon small"><Icon name={ROLE_ICONS[id]} size={22} /></span>, text: ROLE_TEXTS[locale][id].intro[0], count: withRole(id).length }))
      : GUIDE_IDS.map((id) => ({ id, path: itemPath('guide', id, locale), name: GUIDES[id][locale].h1, icon: <span className="roleicon small"><Icon name={GUIDES[id][locale].icon} size={22} /></span>, text: GUIDES[id][locale].description, count: 0 }));
  return (
    <Page locale={locale} active={kind} pair={pagePair(kind)} data={[listData(text.h1, items), breadcrumbs([{ name: t.home, path: PATHS.home[locale] }, { name: t[kind], path: PATHS[kind][locale] }])]}>
      <div className="wrap topichead"><Crumbs locale={locale} trail={[{ name: t[kind] }]} /><h1>{text.h1}</h1><p>{text.lead}</p></div>
      <ul className="wrap indexlist">{items.map((item) => <li key={item.id}>{item.icon}<div><h2><a href={item.path}>{item.name}</a></h2><p>{item.text}</p>{item.count > 0 && <span className="count">{offersCount(item.count, locale)}</span>}</div></li>)}</ul>
      {text.sections && <div className="wrap band"><div className="prose"><Sections items={text.sections} /></div></div>}
    </Page>
  );
}

export function GuidePage({ locale, id }: { locale: Locale; id: GuideId }) {
  const t = UI[locale];
  const guide = GUIDES[id][locale];
  const path = itemPath('guide', id, locale);
  const anchor = (index: number) => `s${index + 1}`;
  return (
    <Page locale={locale} active="guides" itemId={id} pair={itemPair('guide', id)} data={[articleData(locale, guide.h1, guide.description, path, `/og/guide-${id}-${locale}.jpg`), breadcrumbs([{ name: t.home, path: PATHS.home[locale] }, { name: t.guides, path: PATHS.guides[locale] }, { name: guide.short, path }]), faqData(guide.faq)]}>
      <div className="wrap topichead"><Crumbs locale={locale} trail={[{ name: t.guides, path: PATHS.guides[locale] }, { name: guide.short }]} /><h1>{guide.h1}</h1><p>{guide.lead}</p><p className="hint">{t.updated}: <time dateTime={UPDATED}>{new Date(`${UPDATED}T12:00:00Z`).toLocaleDateString(locale === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time></p></div>
      <div className="wrap reading">
        <article className="prose">
          {guide.sections.map((section, index) => (
            <section key={section.h} id={anchor(index)}>
              <h2>{section.h}</h2>
              {section.p?.map((text) => <p key={text}>{text}</p>)}
              {section.table && <div className="tablebox"><table><thead><tr>{section.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead><tbody>{section.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, column) => (column ? <td key={cell} data-label={section.table!.head[column]}>{cell}</td> : <th key={cell} scope="row">{cell}</th>))}</tr>)}</tbody></table></div>}
              {section.list && <ul className="dots">{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
          <a className="actionbox" href={PATHS[guide.action.page][locale] + (guide.action.query ?? '')}><Shot name={guide.action.page} locale={locale} alt="" /><span><span>{guide.action.text}</span><strong>{guide.action.label}<Icon name="arrowRight" size={18} /></strong></span></a>
        </article>
        <aside className="topicside sticky">
          <nav aria-labelledby="toc"><h2 id="toc">{t.onThisPage}</h2><ul className="toc">{guide.sections.map((section, index) => <li key={section.h}><a href={`#${anchor(index)}`}>{section.h}</a></li>)}<li><a href="#faq">{t.faq}</a></li></ul></nav>
          <section><h2>{t.related}</h2><ul className="linklist">{GUIDE_IDS.filter((other) => other !== id).map((other) => <li key={other}><a href={itemPath('guide', other, locale)}><Icon name={GUIDES[other][locale].icon} size={20} />{GUIDES[other][locale].short}</a></li>)}</ul></section>
        </aside>
      </div>
      <div className="wrap band"><Faq locale={locale} items={guide.faq} /></div>
    </Page>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const text = PAGES.about[locale];
  return (
    <Page locale={locale} active="about" pair={pagePair('about')} data={[breadcrumbs([{ name: t.home, path: PATHS.home[locale] }, { name: t.about, path: PATHS.about[locale] }])]}>
      <div className="wrap topichead"><Crumbs locale={locale} trail={[{ name: t.about }]} /><h1>{text.h1}</h1><p>{text.lead}</p></div>
      <div className="wrap reading"><article className="prose"><Sections items={text.sections} /></article>
        <aside className="topicside"><section><h2>{t.tools}</h2><ul className="linklist">{TOOLS.map(([key, icon]) => <li key={key}><a href={PATHS[key][locale]}><Icon name={icon} size={20} />{t[key]}</a></li>)}<li><a href="https://github.com/dawidolko/BitRecruit-Platform-NextJS"><Icon name="brandGithub" size={20} />{t.source}</a></li></ul></section></aside>
      </div>
    </Page>
  );
}
