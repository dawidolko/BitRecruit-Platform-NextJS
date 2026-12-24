'use client';
/* The offer list: search with suggestions, filters in the address, best match first, a preview beside the list, a sheet of filters on a phone. */
import { useCallback, useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react';
import { companyName } from '@/lib/companies';
import { activeCount, applyFilters, countOptions, NO_FILTERS, PAY_MAX, PAY_STEP, readFilters, SORTS, writeFilters, type Filters } from '@/lib/filters';
import { CITIES, cityName, CONTRACT_IDS, CONTRACTS, LEVEL_IDS, LEVELS, MODE_IDS, MODES, money, ROLE_IDS, ROLES } from '@/lib/labels';
import { OFFER_BY_ID, OFFERS } from '@/lib/offers';
import { itemPath, PATHS } from '@/lib/routes';
import { suggest } from '@/lib/search';
import { SKILLS, skillLabel } from '@/lib/skills';
import { compareStore } from '@/lib/store';
import type { Locale } from '@/lib/types';
import { PLN, UI } from '@/lib/ui';
import { CompanyMark, TechIcon } from './marks';
import { ROLE_ICONS } from './nav';
import { OfferCard } from './OfferCard';
import { OfferDetail } from './OfferDetail';
import { SkillDialog, useSkills } from './Skills';
import { Button, IconButton, LinkButton } from './ui/Button';
import { Combobox, type Choice } from './ui/Combobox';
import { Dialog } from './ui/Dialog';
import { Checkbox, RangeField, Segmented } from './ui/Fields';
import { Icon } from './ui/Icon';
import { Select } from './ui/Select';
import { usePopup } from './ui/usePopup';

type GroupKey = 'skill' | 'role' | 'level' | 'mode' | 'contract' | 'city';
const GROUPS: GroupKey[] = ['skill', 'role', 'level', 'mode', 'contract', 'city'];
const PAGE = 15;
const usedSkills = [...SKILLS.keys()].map((id) => [id, OFFERS.filter((offer) => offer.must.includes(id) || offer.nice.includes(id)).length] as const).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([id]) => id);

const groupTitle = (key: GroupKey, locale: Locale) => { const t = UI[locale]; return { skill: t.technology, role: t.role, level: t.level, mode: t.mode, contract: t.contract, city: t.city }[key]; };
function groupOptions(key: GroupKey, locale: Locale): { id: string; label: string }[] {
  switch (key) {
    case 'skill': return usedSkills.map((id) => ({ id, label: skillLabel(id) }));
    case 'role': return ROLE_IDS.map((id) => ({ id, label: ROLES[id][locale] }));
    case 'level': return LEVEL_IDS.map((id) => ({ id: String(id), label: LEVELS[id][locale] }));
    case 'mode': return MODE_IDS.map((id) => ({ id, label: MODES[id][locale] }));
    case 'contract': return CONTRACT_IDS.map((id) => ({ id, label: CONTRACTS[id][locale] }));
    case 'city': return Object.keys(CITIES).map((id) => ({ id, label: cityName(id, locale) }));
  }
}
const chosen = (filters: Filters, key: GroupKey) => (filters[key] as (string | number)[]).map(String);
function toggled(filters: Filters, key: GroupKey, id: string): Filters {
  const list = chosen(filters, key);
  const next = list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
  return { ...filters, [key]: key === 'level' ? next.map(Number) : next };
}

interface Props { filters: Filters; onChange: (filters: Filters) => void; locale: Locale }

function Options({ group, filters, onChange, locale }: Props & { group: GroupKey }) {
  const counts = useMemo(() => countOptions(OFFERS, filters, group), [filters, group]);
  const list = chosen(filters, group);
  return (
    <div className={group === 'skill' ? 'optioncols' : undefined}>
      {groupOptions(group, locale).map(({ id, label }) => (
        <Checkbox key={id} checked={list.includes(id)} count={counts.get(id) ?? 0} disabled={!counts.get(id) && !list.includes(id)} onChange={() => onChange(toggled(filters, group, id))}>
          {group === 'skill' && <TechIcon id={id} size={20} />}{label}
        </Checkbox>
      ))}
    </div>
  );
}

function PayFilter({ filters, onChange, locale }: Props) {
  const t = UI[locale];
  return <RangeField label={t.minPay} value={filters.pay} min={0} max={PAY_MAX} step={PAY_STEP} unit={PLN[locale]} hint={t.minPayHint} onChange={(pay) => onChange({ ...filters, pay })} />;
}

function FilterButton({ title, count, children, wide }: { title: string; count: number; children: React.ReactNode; wide?: boolean }) {
  const id = useId();
  const { anchor, popup, open, setOpen } = usePopup();
  return (
    <>
      <button ref={anchor} type="button" className={`btn plain s40 pick${count ? ' on' : ''}`} aria-haspopup="dialog" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span>{title}</span>{count > 0 && <span className="badge">{count}</span>}<Icon name="chevronDown" size={16} />
      </button>
      <div ref={popup} id={id} popover="manual" className={`pop filterpop${wide ? ' wide' : ''}`} role="dialog" aria-label={title}>{open && children}</div>
    </>
  );
}

export function OffersApp({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const { skills, example } = useSkills();
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [shown, setShown] = useState(PAGE);
  const [picked, setPicked] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [view, setView] = useState<'list' | 'cards'>('list');
  const list = useRef<HTMLDivElement>(null);
  const aside = useRef<HTMLDivElement>(null);
  const compared = compareStore.use();

  // The page is a plain file, so the address is read after start; back and forward keep working.
  useEffect(() => {
    const read = () => { setFilters(readFilters(location.search)); setPicked(new URLSearchParams(location.search).get('offer')); setShown(PAGE); };
    read();
    addEventListener('popstate', read);
    return () => removeEventListener('popstate', read);
  }, []);

  const change = useCallback((next: Filters) => {
    setFilters(next);
    setShown(PAGE);
    setPicked(null);
    history.replaceState(null, '', location.pathname + writeFilters(next));
  }, []);

  const slowText = useDeferredValue(filters.q);
  const found = useMemo(() => applyFilters(OFFERS, { ...filters, q: slowText }, skills), [filters, slowText, skills]);
  const current = OFFER_BY_ID.get(picked && found.some((offer) => offer.id === picked) ? picked : found[0]?.id ?? '');
  const count = activeCount(filters);

  const suggestions = useMemo<Choice[]>(() => suggest(filters.q, OFFERS, locale).map((item) => ({
    key: `${item.kind}:${item.id}`, label: item.label, note: item.note, group: t.groups[item.kind],
    lead: item.kind === 'skill' ? <TechIcon id={item.id} size={24} /> : item.kind === 'role' ? <Icon name={ROLE_ICONS[item.id as keyof typeof ROLE_ICONS]} size={22} /> : item.kind === 'city' ? <Icon name="mapPin" size={22} /> : <CompanyMark id={item.kind === 'company' ? item.id : OFFER_BY_ID.get(item.id)?.company} size={28} />,
  })), [filters.q, locale, t]);
  const take = (choice: Choice) => {
    const [kind, id] = choice.key.split(':');
    if (kind === 'offer') { location.href = itemPath('offer', id, locale); return; }
    if (kind === 'company') { change({ ...filters, q: companyName(id) }); return; }
    const key = kind as 'skill' | 'role' | 'city';
    change({ ...(chosen(filters, key).includes(id) ? filters : toggled(filters, key, id)), q: '' });
  };

  const chips = [
    ...GROUPS.flatMap((key) => chosen(filters, key).map((id) => ({ key: `${key}-${id}`, label: groupOptions(key, locale).find((option) => option.id === id)?.label ?? id, remove: () => change(toggled(filters, key, id)) }))),
    ...(filters.pay ? [{ key: 'pay', label: `${t.minPay} ${money(filters.pay)} ${PLN[locale]}`, remove: () => change({ ...filters, pay: 0 }) }] : []),
  ];
  const clear = () => change({ ...NO_FILTERS, sort: filters.sort });

  const preview = (id: string) => (event: React.MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || view === 'cards' || !matchMedia('(min-width: 1100px)').matches) return;
    event.preventDefault();
    setPicked(id);
    aside.current?.scrollTo({ top: 0 });
  };
  const more = () => {
    const first = shown;
    setShown(shown + PAGE);
    requestAnimationFrame(() => list.current?.querySelectorAll<HTMLElement>('.offer h2 a')[first]?.focus());
  };

  const sortOptions = SORTS.map((value) => ({ value, label: t.sorts[value] }));
  const skillsButton = <Button icon="stack2" className="skillsbtn" onClick={() => setSkillsOpen(true)}>{t.mySkills}<span className="badge">{skills.size}</span></Button>;

  return (
    <div className="offersapp">
      <div className="toolbar">
        <div className="wrap">
          <div className="searchrow">
            <Combobox label={t.search} hideLabel placeholder={t.searchPlaceholder} value={filters.q} onValue={(q) => change({ ...filters, q })} choices={suggestions} onPick={take} clearLabel={t.clear} empty={t.nothing} className="searchbox" />
            {skillsButton}
          </div>
          <div className="filterrow wideonly">
            {GROUPS.map((key) => <FilterButton key={key} title={groupTitle(key, locale)} count={filters[key].length} wide={key === 'skill'}><Options group={key} filters={filters} onChange={change} locale={locale} /></FilterButton>)}
            <FilterButton title={t.minPay} count={filters.pay ? 1 : 0}><div className="paypop"><PayFilter filters={filters} onChange={change} locale={locale} /></div></FilterButton>
          </div>
          <div className="filterrow phoneonly">
            <Button icon="adjustmentsHorizontal" on={count > 0} aria-haspopup="dialog" onClick={() => setSheet(true)}>{t.filters}{count > 0 && <span className="badge">{count}</span>}</Button>
            <Select label={t.sort} hideLabel value={filters.sort} options={sortOptions} onChange={(sort) => change({ ...filters, sort })} align="end" />
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="resultbar">
          <div className="resulttext"><p><strong role="status">{t.results(found.length)}.</strong> <span className="muted">{t.examples}</span></p>
            {example && filters.sort === 'match' && <p className="muted">{t.rankedBy} {[...skills].map(skillLabel).join(', ')}. <button type="button" className="textbtn" onClick={() => setSkillsOpen(true)}>{t.mySkillsEdit}</button></p>}</div>
          <div className="row wideonly">
            <Select label={t.sort} hideLabel prefix={`${t.sort}:`} size={36} value={filters.sort} options={sortOptions} onChange={(sort) => change({ ...filters, sort })} align="end" className="sortfield" />
            <Segmented label={t.view} hideLabel value={view} onChange={setView} options={[{ value: 'list', label: t.viewList, icon: 'list' }, { value: 'cards', label: t.viewCards, icon: 'layoutGrid' }]} />
          </div>
        </div>
        {chips.length > 0 && (
          <div className="activechips">
            {chips.map((chip) => <button key={chip.key} type="button" className="chip drop" aria-label={t.removeFilter(chip.label)} onClick={chip.remove}>{chip.label}<Icon name="x" size={14} /></button>)}
            <Button look="quiet" size={32} onClick={clear}>{t.clearAll}</Button>
          </div>
        )}

        {found.length ? (
          <div className={`results ${view}`}>
            <div ref={list} className="offerlist">
              {found.slice(0, shown).map((offer) => <OfferCard key={offer.id} level="h2" offer={offer} locale={locale} skills={skills} variant={view === 'list' ? 'row' : 'tile'} selected={view === 'list' && current?.id === offer.id} onPreview={preview(offer.id)} />)}
              {shown < found.length && <Button size={44} className="showmore" onClick={more}>{t.showMore(Math.min(PAGE, found.length - shown))}</Button>}
            </div>
            {view === 'list' && current && <div ref={aside} className="preview" role="region" aria-label={current.title} tabIndex={0}><OfferDetail offer={current} locale={locale} /></div>}
          </div>
        ) : (
          <div className="none"><h2>{t.noneTitle}</h2><p className="muted">{t.noneText}</p><div className="row">{chips.map((chip) => <Button key={chip.key} size={36} after="x" onClick={chip.remove}>{chip.label}</Button>)}<Button size={36} look="main" onClick={clear}>{t.clearAll}</Button></div></div>
        )}
      </div>

      {compared.length > 0 && (
        <div className="tray" role="region" aria-label={t.compare}>
          <span className="traymarks">{compared.map((id) => <CompanyMark key={id} id={OFFER_BY_ID.get(id)?.company} size={32} />)}</span>
          <p>{t.comparePicked(compared.length)}</p>
          {compared.length === 2 && <LinkButton look="main" size={36} href={`${PATHS.compare[locale]}?a=${compared[0]}&b=${compared[1]}`}>{t.compareGo}</LinkButton>}
          <IconButton icon="x" size={36} label={t.clearAll} tip={false} onClick={() => compareStore.set([])} />
        </div>
      )}

      <Dialog open={sheet} onClose={() => setSheet(false)} title={t.filters} closeLabel={t.close} foot={<><Button look="quiet" disabled={!count} onClick={clear}>{t.clearAll}</Button><Button look="main" onClick={() => setSheet(false)}>{t.show(found.length)}</Button></>}>
        <div className="filtersheet">
          <PayFilter filters={filters} onChange={change} locale={locale} />
          {GROUPS.map((key) => (
            <details key={key} open={filters[key].length > 0 || key === 'skill'}>
              <summary>{groupTitle(key, locale)}{filters[key].length > 0 && <span className="badge">{filters[key].length}</span>}<Icon name="chevronDown" size={18} /></summary>
              <Options group={key} filters={filters} onChange={change} locale={locale} />
            </details>
          ))}
        </div>
      </Dialog>
      <SkillDialog locale={locale} open={skillsOpen} onClose={() => setSkillsOpen(false)} />
    </div>
  );
}
