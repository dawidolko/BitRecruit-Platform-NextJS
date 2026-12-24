'use client';
/*
 * The living board of the home page: real offers in three columns by the number of required skills that are missing.
 * Changing a skill moves the cards to their new places (first, last, invert, play), so the reason for the change can be seen.
 */
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { companyName } from '@/lib/companies';
import { cityName, MODES, payRange } from '@/lib/labels';
import { bestNextSkill, lanes, matchOffer, type LaneId } from '@/lib/match';
import { OFFERS } from '@/lib/offers';
import { itemPath, PATHS } from '@/lib/routes';
import { COMMON_SKILLS, skillLabel } from '@/lib/skills';
import { skillStore, toggleSkill } from '@/lib/store';
import type { Locale, Offer } from '@/lib/types';
import { PLN, UI } from '@/lib/ui';
import { Bits, CompanyMark } from './marks';
import { SkillChip } from './OfferCard';
import { SkillSearch, SkillToggle, useSkills } from './Skills';
import { Button, LinkButton } from './ui/Button';

const useBrowserLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const SHOWN = 3;
const BOARD_SKILLS = COMMON_SKILLS.slice(0, 16);

function useFlight(key: string) {
  const root = useRef<HTMLDivElement>(null);
  const places = useRef<Map<string, DOMRect> | null>(null);
  useBrowserLayout(() => {
    const board = root.current;
    if (!board) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11yp-motion');
    const base = board.getBoundingClientRect();
    const now = new Map<string, DOMRect>();
    let order = 0;
    for (const card of board.querySelectorAll<HTMLElement>('[data-card]')) {
      const box = card.getBoundingClientRect();
      const place = new DOMRect(box.x - base.x, box.y - base.y, box.width, box.height);
      if (!place.width) continue;
      now.set(card.dataset.card!, place);
      const before = places.current;
      if (!before || still) continue;
      const old = before.get(card.dataset.card!);
      if (!old) card.animate([{ opacity: 0, transform: 'translateY(28px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 120 + order * 30, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      else if (Math.abs(old.x - place.x) + Math.abs(old.y - place.y) > 2) {
        const dx = old.x - place.x;
        const dy = old.y - place.y;
        const tilt = Math.max(-4, Math.min(4, dx / 90));
        card.animate([
          { transform: `translate(${dx}px, ${dy}px)`, zIndex: 3 },
          { transform: `translate(${dx * .4}px, ${dy * .4 - 14}px) rotate(${-tilt}deg)`, zIndex: 3, offset: .5 },
          { transform: 'none', zIndex: 3 },
        ], { duration: 520, easing: 'cubic-bezier(.3,.7,.2,1)' });
      }
      order += 1;
    }
    places.current = now;
  }, [key]);
  return root;
}

function Card({ offer, locale, skills, index }: { offer: Offer; locale: Locale; skills: ReadonlySet<string>; index: number }) {
  const t = UI[locale];
  const { have, missing } = matchOffer(offer, skills);
  const pay = offer.b2b ?? offer.uop!;
  return (
    <article className="bcard" data-card={offer.id} style={{ '--n': index } as React.CSSProperties}>
      <CompanyMark id={offer.company} size={36} />
      <div className="bcardtop"><h3><a href={itemPath('offer', offer.id, locale)}>{offer.title}</a></h3><p className="muted">{companyName(offer.company)}, {offer.mode === 'remote' ? MODES.remote[locale].toLowerCase() : cityName(offer.city, locale)}</p></div>
      <p className="bcardpay num"><strong>{payRange(pay)}</strong> {PLN[locale]} {offer.b2b ? 'B2B' : t.gross}</p>
      <div className="bcardend">
        <Bits have={have.length} all={offer.must.length} label={t.bits(have.length, offer.must.length)} />
        {missing.map((id) => <SkillChip key={id} id={id} locale={locale} onAdd={() => toggleSkill(id)} />)}
        {!missing.length && <span className="allin">{have.map((id) => skillLabel(id, locale)).slice(0, 2).join(', ')}{have.length > 2 ? ` +${have.length - 2}` : ''}</span>}
      </div>
    </article>
  );
}

export function Board({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const { skills, example } = useSkills();
  const sorted = useMemo(() => lanes(OFFERS, skills), [skills]);
  const next = useMemo(() => bestNextSkill(OFFERS, skills), [skills]);
  const root = useFlight([...skills].join());
  const names: Record<LaneId, string> = { fits: t.laneFits, one: t.laneOne, two: t.laneTwo };
  const others = [...skills].filter((id) => !BOARD_SKILLS.includes(id));
  let index = 0;
  return (
    <section className="board" aria-label={t.boardLabel}>
      <div className="boardside">
        <div className="boardhead"><h2>{t.mySkills}</h2>{example ? <span className="muted small">{t.mySkillsExample}</span> : <Button look="quiet" size={32} onClick={() => skillStore.set([])} disabled={!skills.size}>{t.startAgain}</Button>}</div>
        <div className="skillset">{[...others, ...BOARD_SKILLS].map((id) => <SkillToggle key={id} id={id} on={skills.has(id)} locale={locale} />)}</div>
        <SkillSearch locale={locale} skills={skills} />
        {next && <button type="button" className="nextskill" onClick={() => toggleSkill(next.id)}>{t.next(skillLabel(next.id, locale), next.opens)}</button>}
      </div>
      <div className="lanes" ref={root} aria-live="off">
        {(['fits', 'one', 'two'] as const).map((id) => (
          <div key={id} className={`lane ${id}`}>
            <div className="lanehead"><h2>{names[id]}</h2><span className="count">{sorted[id].length}</span></div>
            {sorted[id].slice(0, SHOWN).map((offer) => <Card key={offer.id} offer={offer} locale={locale} skills={skills} index={index++} />)}
            {!sorted[id].length && <p className="laneempty">{t.laneEmpty}</p>}
          </div>
        ))}
      </div>
      <div className="boardend"><p className="muted small">{t.examples}</p><LinkButton look="main" after="arrowRight" href={PATHS.offers[locale]}>{t.seeAll(OFFERS.length)}</LinkButton></div>
    </section>
  );
}
