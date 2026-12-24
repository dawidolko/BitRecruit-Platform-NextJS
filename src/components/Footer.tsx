/* Footer with every section of the site, so no page is more than two steps away, plus support links and the install button. */
import { GUIDES } from '@/content/guides';
import { ROLES, ROLE_IDS } from '@/lib/labels';
import { GUIDE_IDS, itemPath, PATHS, TECH_IDS } from '@/lib/routes';
import { skillLabel } from '@/lib/skills';
import type { Locale } from '@/lib/types';
import { UI } from '@/lib/ui';
import { SUPPORT_LINKS } from './nav';
import { Logo } from './marks';
import { Icon } from './ui/Icon';

export function Footer({ locale }: { locale: Locale }) {
  const t = UI[locale];
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="footgrid">
          <nav aria-labelledby="f-tech"><h2 id="f-tech">{t.techs}</h2><ul className="two">{TECH_IDS.map((id) => <li key={id}><a href={itemPath('tech', id, locale)}>{skillLabel(id, locale)}</a></li>)}</ul></nav>
          <nav aria-labelledby="f-role"><h2 id="f-role">{t.roles}</h2><ul>{ROLE_IDS.map((id) => <li key={id}><a href={itemPath('role', id, locale)}>{ROLES[id][locale]}</a></li>)}</ul></nav>
          <nav aria-labelledby="f-tool"><h2 id="f-tool">{t.tools}</h2><ul><li><a href={PATHS.offers[locale]}>{t.offers}</a></li>{(['compare', 'tracker', 'calculator', 'about'] as const).map((key) => <li key={key}><a href={PATHS[key][locale]}>{t[key]}</a></li>)}</ul></nav>
          <nav aria-labelledby="f-guide"><h2 id="f-guide">{t.guides}</h2><ul>{GUIDE_IDS.map((id) => <li key={id}><a href={itemPath('guide', id, locale)}>{GUIDES[id][locale].short}</a></li>)}</ul></nav>
        </div>
        <div className="footend">
          <div><Logo /><p>{t.footNote}<br />{t.footBy} <a href="https://dawidolko.pl" rel="author">Dawid Olko</a> · <a href="https://github.com/dawidolko/BitRecruit-Platform-NextJS">{t.source}</a></p></div>
          <div className="footsupport">
            <p>{t.supportLead}</p>
            <div className="row">
              {SUPPORT_LINKS.map(([name, href, icon]) => <a key={name} className="btn plain s40" href={href} target="_blank" rel="noopener"><Icon name={icon} size={18} />{name}<span className="sr"> ({t.newTab})</span></a>)}
              <button type="button" className="btn plain s40 install" data-pwa-install="" aria-expanded="false"><Icon name="download" size={18} />{t.install}</button>
            </div>
            <p className="hint" data-pwa-hint="" hidden>{t.installHint}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
