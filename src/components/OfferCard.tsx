'use client';
/* One offer in a list, a grid or the board of the home page, with the visitor's skills marked on it. */
import { companyName } from '@/lib/companies';
import { cityName, CONTRACTS, daysAgo, MODES, payRange } from '@/lib/labels';
import { matchOffer } from '@/lib/match';
import { itemPath } from '@/lib/routes';
import { skillLabel } from '@/lib/skills';
import { compareStore, toggleCompare, trackerStore } from '@/lib/store';
import { toggleSaved } from '@/lib/tracker';
import type { Locale, Offer } from '@/lib/types';
import { PLN, UI } from '@/lib/ui';
import { Bits, CompanyMark } from './marks';
import { Button, IconButton } from './ui/Button';
import { Icon } from './ui/Icon';
import { toast } from './ui/Toast';

export function saveOffer(offer: Offer, locale: Locale) {
  const t = UI[locale];
  const before = trackerStore.get();
  trackerStore.set((now) => toggleSaved(now, { id: offer.id, title: offer.title, company: companyName(offer.company) }));
  const added = trackerStore.get().some((entry) => entry.offer === offer.id);
  toast(added ? t.savedToast : t.removedToast, { label: t.undo, run: () => trackerStore.set(before) });
}

export function SaveButton({ offer, locale, labelled, size = 36 }: { offer: Offer; locale: Locale; labelled?: boolean; size?: 36 | 40 | 44 }) {
  const t = UI[locale];
  const entry = trackerStore.use().find((item) => item.offer === offer.id);
  const icon = entry ? 'bookmarkFilled' : 'bookmark';
  if (entry && entry.stage !== 'saved') {
    const name = `${t.inTracker} ${t.stages[entry.stage]}`;
    return labelled ? <Button size={size} icon="layoutKanban" on disabled>{t.stages[entry.stage]}</Button> : <IconButton size={size} icon="layoutKanban" on label={name} aria-disabled className="held" />;
  }
  return labelled
    ? <Button size={size} icon={icon} on={Boolean(entry)} aria-pressed={Boolean(entry)} onClick={() => saveOffer(offer, locale)}>{entry ? t.saved : t.saveOffer}</Button>
    : <IconButton size={size} icon={icon} on={Boolean(entry)} label={entry ? t.unsave : t.saveOffer} aria-pressed={Boolean(entry)} onClick={() => saveOffer(offer, locale)} />;
}

export function CompareButton({ offer, locale, labelled, size = 36 }: { offer: Offer; locale: Locale; labelled?: boolean; size?: 36 | 40 | 44 }) {
  const t = UI[locale];
  const on = compareStore.use().includes(offer.id);
  return labelled
    ? <Button size={size} icon="arrowsExchange" on={on} aria-pressed={on} onClick={() => toggleCompare(offer.id)}>{on ? t.compareOn : t.compareAdd}</Button>
    : <IconButton size={size} icon="arrowsExchange" on={on} label={on ? t.compareOn : t.compareAdd} aria-pressed={on} onClick={() => toggleCompare(offer.id)} />;
}

export function PayLines({ offer, locale, brief }: { offer: Offer; locale: Locale; brief?: boolean }) {
  const t = UI[locale];
  const lines = ([['b2b', offer.b2b, `B2B, ${t.net}`, 'B2B'], ['uop', offer.uop, `${CONTRACTS.uop[locale]}, ${t.gross}`, t.uopShort]] as const).filter(([, pay]) => pay);
  return (
    <div className="pay">
      {lines.map(([key, pay, note, short]) => <p key={key}><strong className="num">{payRange(pay!)}&nbsp;{PLN[locale]}</strong><span>{brief ? short : note}</span></p>)}
    </div>
  );
}

export function SkillChip({ id, state, locale, onAdd }: { id: string; state?: 'have' | 'missing'; locale: Locale; onAdd?: () => void }) {
  const label = skillLabel(id);
  if (onAdd) return <button type="button" className="chip add" aria-label={UI[locale].addOne(label)} onClick={onAdd}><Icon name="plus" size={14} />{label}</button>;
  return <span className={`chip ${state ?? ''}`}>{state === 'have' && <><Icon name="check" size={14} /><span className="sr">{UI[locale].has}: </span></>}{label}</span>;
}

export function OfferCard({ offer, locale, skills, variant, selected, onPreview, level = 'h3' }: {
  offer: Offer; locale: Locale; skills: ReadonlySet<string>; variant: 'row' | 'tile'; selected?: boolean; level?: 'h2' | 'h3';
  /** On a wide screen a plain click shows the offer next to the list; the link still opens its own page. */
  onPreview?: (event: React.MouseEvent) => void;
}) {
  const t = UI[locale];
  const match = matchOffer(offer, skills);
  const Title = level;
  return (
    <article className={`offer ${variant}${selected ? ' selected' : ''}`} data-offer={offer.id}>
      <CompanyMark id={offer.company} size={variant === 'row' ? 44 : 40} />
      <div className="offermain">
        <Title><a href={itemPath('offer', offer.id, locale)} onClick={onPreview} aria-current={selected || undefined}>{offer.title}</a></Title>
        <p className="muted">{companyName(offer.company)}<span className="dot" />{cityName(offer.city, locale)}<span className="dot" />{MODES[offer.mode][locale]}{variant === 'row' && <><span className="dot" /><span className="when">{daysAgo(offer.days, locale)}</span></>}</p>
      </div>
      <PayLines offer={offer} locale={locale} brief />
      <div className="chips">{offer.must.map((id) => <SkillChip key={id} id={id} locale={locale} state={skills.has(id) ? 'have' : 'missing'} />)}</div>
      <div className="offerfoot">
        {variant === 'tile' && <><Bits have={match.have.length} all={offer.must.length} label={t.bits(match.have.length, offer.must.length)} /><span className="muted when">{t.posted} {daysAgo(offer.days, locale)}</span></>}
        <span className="acts"><CompareButton offer={offer} locale={locale} /><SaveButton offer={offer} locale={locale} /></span>
      </div>
    </article>
  );
}

