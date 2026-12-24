'use client';
/* Site navigation: wide menus on a computer, one full-height sheet on a phone. The language switch keeps the page and its filters. */
import { useEffect, useRef, useState } from 'react';
import { ROLES, ROLE_IDS } from '@/lib/labels';
import { itemPath, PATHS, TECH_IDS, type PageKey, type Pair } from '@/lib/routes';
import { skillLabel } from '@/lib/skills';
import type { Locale } from '@/lib/types';
import { UI } from '@/lib/ui';
import { Logo, TechIcon } from './marks';
import { ROLE_ICONS, SUPPORT_LINKS, TOOLS } from './nav';
import { openAccessibility } from './SharedWidgets';
import { ThemeButton } from './ThemeButton';
import { Button, IconButton, LinkButton } from './ui/Button';
import { Dialog } from './ui/Dialog';
import { Icon } from './ui/Icon';

type Group = 'techs' | 'roles' | 'tools';

export function Header({ locale, active, pair, itemId }: { locale: Locale; active?: PageKey; pair: Pair; itemId?: string }) {
  const t = UI[locale];
  const other: Locale = locale === 'en' ? 'pl' : 'en';
  const [group, setGroup] = useState<Group | null>(null);
  const [sheet, setSheet] = useState(false);
  const [moved, setMoved] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const scroll = () => setMoved(scrollY > 4);
    scroll();
    addEventListener('scroll', scroll, { passive: true });
    return () => removeEventListener('scroll', scroll);
  }, []);
  useEffect(() => {
    if (!group) return;
    const outside = (event: Event) => { if (!root.current?.contains(event.target as Node)) setGroup(null); };
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      root.current?.querySelector<HTMLElement>(`[aria-controls="nav-${group}"]`)?.focus();
      setGroup(null);
    };
    addEventListener('pointerdown', outside);
    addEventListener('focusin', outside);
    addEventListener('keydown', key);
    return () => { removeEventListener('pointerdown', outside); removeEventListener('focusin', outside); removeEventListener('keydown', key); };
  }, [group]);

  const current = (key: PageKey, id?: string) => (active === key && itemId === id ? ('page' as const) : undefined);
  const groupActive: Record<Group, boolean> = { techs: active === 'techs', roles: active === 'roles', tools: active === 'compare' || active === 'tracker' || active === 'calculator' };
  // Filters live in the address, so they are carried over at the moment of the click.
  const keepQuery = (event: React.MouseEvent<HTMLAnchorElement>) => { event.currentTarget.href = pair[other] + location.search + location.hash; };

  const techLinks = (row: string) => TECH_IDS.map((id) => <a key={id} className={row} href={itemPath('tech', id, locale)} aria-current={current('techs', id)}><TechIcon id={id} size={row === 'sheetrow' ? 24 : 22} />{skillLabel(id, locale)}</a>);
  const roleLinks = (row: string) => ROLE_IDS.map((id) => <a key={id} className={row} href={itemPath('role', id, locale)} aria-current={current('roles', id)}><Icon name={ROLE_ICONS[id]} size={22} />{ROLES[id][locale]}</a>);
  const languageLink = (className: string, text: string) => <a className={className} href={pair[other]} hrefLang={other} lang={other} onClick={keepQuery}><Icon name="language" size={20} />{text}{text === t.language ? null : <span className="sr">, {t.languageLabel}</span>}</a>;

  return (
    <header ref={root} className={`head${moved || group ? ' moved' : ''}`}>
      <div className="wrap headrow">
        <a href={PATHS.home[locale]} className="logolink" aria-label={`BitRecruit, ${t.home}`} aria-current={active === 'home' ? 'page' : undefined}><Logo /></a>
        <nav className="headnav" aria-label={t.nav}>
          {(['techs', 'roles', 'tools'] as const).map((id) => (
            <button key={id} type="button" className={`navitem${groupActive[id] ? ' here' : ''}`} aria-expanded={group === id} aria-controls={`nav-${id}`} onClick={() => setGroup(group === id ? null : id)}>
              {t[id]}<Icon name="chevronDown" size={16} />
            </button>
          ))}
          <a className={`navitem${active === 'guides' ? ' here' : ''}`} href={PATHS.guides[locale]} aria-current={active === 'guides' && !itemId ? 'page' : undefined}>{t.guides}</a>
        </nav>
        <div className="headend">
          {languageLink('btn quiet s40 wideonly', other.toUpperCase())}
          <ThemeButton labels={[t.theme, t.themeLight]} className="wideonly" />
          <IconButton icon="accessible" label={t.a11y} onClick={openAccessibility} data-a11y-open="" />
          <LinkButton look="main" href={PATHS.offers[locale]} className="headmain" aria-current={active === 'offers' && !itemId ? 'page' : undefined}>{t.browse}</LinkButton>
          <IconButton icon="menu2" label={t.menu} className="phoneonly" tip={false} aria-haspopup="dialog" onClick={() => setSheet(true)} />
        </div>
      </div>

      <div id="nav-techs" className="mega" hidden={group !== 'techs'}>
        <div className="wrap megabox"><div className="megagrid four">{techLinks('megarow')}</div><LinkButton look="quiet" size={36} after="arrowRight" href={PATHS.techs[locale]}>{t.all}</LinkButton></div>
      </div>
      <div id="nav-roles" className="mega" hidden={group !== 'roles'}>
        <div className="wrap megabox"><div className="megagrid four">{roleLinks('megarow')}</div><LinkButton look="quiet" size={36} after="arrowRight" href={PATHS.roles[locale]}>{t.all}</LinkButton></div>
      </div>
      <div id="nav-tools" className="mega" hidden={group !== 'tools'}>
        <div className="wrap megabox"><div className="megagrid three">
          {TOOLS.map(([key]) => (
            <a key={key} className="megacard" href={PATHS[key][locale]} aria-current={current(key)}>
              <span className="shot"><img className="onlight" src={`/shots/${key}-${locale}-light.webp`} alt="" width={480} height={270} loading="lazy" /><img className="ondark" src={`/shots/${key}-${locale}-dark.webp`} alt="" width={480} height={270} loading="lazy" /></span>
              <strong>{t[key]}</strong><span className="muted">{t.toolsNote[key]}</span>
            </a>
          ))}
        </div></div>
      </div>

      <Dialog open={sheet} onClose={() => setSheet(false)} title={t.menu} closeLabel={t.close} full className="menusheet">
        <nav aria-label={t.menu}>
          <LinkButton look="main" size={44} className="block" icon="briefcase" href={PATHS.offers[locale]}>{t.browse}</LinkButton>
          <h3>{t.tools}</h3>
          {TOOLS.map(([key, icon]) => <a key={key} className="sheetrow" href={PATHS[key][locale]} aria-current={current(key)}><Icon name={icon} size={22} />{t[key]}</a>)}
          <h3><a href={PATHS.techs[locale]}>{t.techs}<Icon name="chevronRight" size={18} /></a></h3><div className="sheetgrid">{techLinks('sheetrow')}</div>
          <h3><a href={PATHS.roles[locale]}>{t.roles}<Icon name="chevronRight" size={18} /></a></h3>{roleLinks('sheetrow')}
          <h3>{t.more}</h3>
          <a className="sheetrow" href={PATHS.guides[locale]} aria-current={current('guides')}><Icon name="books" size={22} />{t.guides}</a>
          <a className="sheetrow" href={PATHS.about[locale]} aria-current={current('about')}><Icon name="infoCircle" size={22} />{t.about}</a>
          {languageLink('sheetrow', t.language)}
          <ThemeButton labels={[t.theme, t.themeLight]} row />
          <Button look="quiet" size={44} className="sheetrow" icon="accessible" onClick={() => { setSheet(false); setTimeout(openAccessibility, 60); }}>{t.a11y}</Button>
          <h3>{t.support}</h3>
          {SUPPORT_LINKS.map(([name, href, icon]) => <a key={name} className="sheetrow" href={href} target="_blank" rel="noopener"><Icon name={icon} size={22} />{name}<span className="sr"> ({t.newTab})</span></a>)}
        </nav>
      </Dialog>
    </header>
  );
}
