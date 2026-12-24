'use client';
/* The full text of an offer: next to the list on a wide screen and as a page of its own. */
import { useMemo } from 'react';
import { dutiesOf, processOf } from '@/content/duties';
import { COMPANIES } from '@/lib/companies';
import { cityName, CONTRACTS, daysAgo, LEVELS, MODES, money, ROLES } from '@/lib/labels';
import { matchOffer } from '@/lib/match';
import { b2b, employment, middle } from '@/lib/pay';
import { itemPath, PATHS } from '@/lib/routes';
import { trackerStore, toggleSkill } from '@/lib/store';
import { isoDay, moveEntry, toggleSaved } from '@/lib/tracker';
import type { Locale, Offer } from '@/lib/types';
import { PLN, UI } from '@/lib/ui';
import { Bits, CompanyMark, TechIcon } from './marks';
import { skillLabel } from '@/lib/skills';
import { CompareButton, PayLines, SaveButton } from './OfferCard';
import { useSkills } from './Skills';
import { Button, LinkButton } from './ui/Button';
import { Icon } from './ui/Icon';
import { toast } from './ui/Toast';

export function OfferDetail({ offer, locale, page }: { offer: Offer; locale: Locale; page?: boolean }) {
  const t = UI[locale];
  const { skills } = useSkills();
  const match = matchOffer(offer, skills);
  const company = COMPANIES.get(offer.company)!;
  const entry = trackerStore.use().find((item) => item.offer === offer.id);
  const pocket = useMemo(() => ([['b2b', offer.b2b && b2b(middle(offer.b2b))], ['uop', offer.uop && employment(middle(offer.uop))]] as const).filter(([, result]) => result), [offer]);
  const Title = page ? 'h1' : 'h2';
  const Sub = page ? 'h2' : 'h3';
  const Small = page ? 'h3' : 'h4';

  const apply = () => {
    const before = trackerStore.get();
    trackerStore.set((now) => moveEntry(now.some((item) => item.offer === offer.id) ? now : toggleSaved(now, { id: offer.id, title: offer.title, company: company.name }), entry?.id ?? offer.id, 'applied', null, isoDay()));
    toast(t.moved(offer.title, t.stages.applied), { label: t.undo, run: () => trackerStore.set(before) });
  };
  const skill = (id: string) => {
    const on = skills.has(id);
    return <li key={id}><button type="button" className={`skill${on ? ' on' : ''}`} aria-pressed={on} onClick={() => toggleSkill(id)}><TechIcon id={id} size={20} />{skillLabel(id, locale)}<Icon name={on ? 'check' : 'plus'} size={16} /></button></li>;
  };

  return (
    <div className="detail">
      <div className="detailhead">
        <CompanyMark id={offer.company} size={56} />
        <div><Title>{page ? offer.title : <a href={itemPath('offer', offer.id, locale)}>{offer.title}</a>}</Title><p className="muted">{company.name}<span className="dot" />{ROLES[offer.role][locale]}<span className="dot" />{LEVELS[offer.level][locale]}</p></div>
      </div>
      <PayLines offer={offer} locale={locale} />
      <div className="row detailacts">
        <SaveButton offer={offer} locale={locale} labelled size={40} /><CompareButton offer={offer} locale={locale} labelled size={40} />
        {(!entry || entry.stage === 'saved') && <Button icon="send" onClick={apply}>{t.markApplied}</Button>}
      </div>
      {entry && <p className="intracker"><Icon name="layoutKanban" size={18} />{t.inTracker} <a href={PATHS.tracker[locale]}>{t.stages[entry.stage]}</a></p>}

      <dl className="facts">
        <div><dt>{t.mode}</dt><dd>{MODES[offer.mode][locale]}</dd></div>
        <div><dt>{t.city}</dt><dd>{cityName(offer.city, locale)}</dd></div>
        <div><dt>{t.contract}</dt><dd>{offer.b2b && offer.uop ? `B2B, ${CONTRACTS.uop[locale].toLowerCase()}` : CONTRACTS[offer.b2b ? 'b2b' : 'uop'][locale]}</dd></div>
        <div><dt>{t.posted}</dt><dd>{daysAgo(offer.days, locale)}</dd></div>
      </dl>

      <p className="lead">{offer.about[locale]}</p>

      <div className="matchbox">
        <div className="matchhead"><Sub>{t.yourMatch}</Sub><Bits have={match.have.length} all={offer.must.length} label={t.bits(match.have.length, offer.must.length)} /></div>
        <p>{match.missing.length ? `${t.bits(match.have.length, offer.must.length)}. ${t.missing}: ${match.missing.map((id) => skillLabel(id, locale)).join(', ')}.` : t.allSkills}</p>
        <Small className="matchlabel">{t.must}</Small><ul className="skillset">{offer.must.map(skill)}</ul>
        <Small className="matchlabel">{t.nice}</Small><ul className="skillset">{offer.nice.map(skill)}</ul>
      </div>

      <Sub>{t.whatYouDo}</Sub><ul className="dots">{dutiesOf(offer, locale).map((item) => <li key={item}>{item}</li>)}</ul>
      <Sub>{t.inPocket}</Sub>
      <div className="pocket">{pocket.map(([key, result]) => <p key={key}><strong className="num">{money(result!.net / 12)}&nbsp;{PLN[locale]}</strong><span>{CONTRACTS[key][locale]}, {t.perMonth}</span></p>)}</div>
      <p className="hint">{t.inPocketNote}. {t.simplified} <a href={PATHS.calculator[locale]}>{t.calculator}</a></p>
      <Sub>{t.process}</Sub><ol className="steps">{processOf(offer, locale).map((item) => <li key={item}>{item}</li>)}</ol>
      <Sub>{t.aboutCompany}</Sub><p>{company.name}: {company.about[locale].charAt(0).toLowerCase() + company.about[locale].slice(1)}, {company.people} {t.people}.</p>
      <p className="note"><Icon name="infoCircle" size={20} /><span><strong>{t.exampleTitle}.</strong> {t.exampleText}</span></p>
      {!page && <LinkButton className="openpage" after="arrowRight" href={itemPath('offer', offer.id, locale)}>{t.open}</LinkButton>}
    </div>
  );
}
