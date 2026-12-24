'use client';
/* Two offers side by side: pay counted to the same take-home figure, conditions and skills. The pair is kept in the address. */
import { useEffect, useMemo, useState } from 'react';
import { companyName } from '@/lib/companies';
import { cityName, CONTRACTS, daysAgo, LEVELS, MODES, money, payRange } from '@/lib/labels';
import { matchOffer } from '@/lib/match';
import { OFFER_BY_ID, OFFERS } from '@/lib/offers';
import { b2b, employment, middle } from '@/lib/pay';
import { itemPath, PATHS } from '@/lib/routes';
import { fold, words } from '@/lib/search';
import { compareStore } from '@/lib/store';
import type { Locale, Offer } from '@/lib/types';
import { PLN, UI } from '@/lib/ui';
import { Bits, CompanyMark } from './marks';
import { SaveButton, SkillChip } from './OfferCard';
import { useSkills } from './Skills';
import { Button, LinkButton } from './ui/Button';
import { Combobox } from './ui/Combobox';
import { Icon } from './ui/Icon';
import { toast } from './ui/Toast';

const PAIRS: [string, string][] = [
  ['senior-react-developer-ostoja-pay', 'design-system-engineer-tessera'],
  ['java-developer-ostoja-pay', 'go-developer-gridwell'],
  ['data-scientist-plonek', 'data-engineer-lumbrix'],
];

function Picker({ label, offer, other, locale, onPick }: { label: string; offer?: Offer; other?: Offer; locale: Locale; onPick: (id: string | null) => void }) {
  const t = UI[locale];
  const [text, setText] = useState<string | null>(null);
  const shown = text ?? (offer ? `${offer.title}, ${companyName(offer.company)}` : '');
  const choices = useMemo(() => {
    const wanted = words(text ?? '');
    return OFFERS.filter((item) => item !== other && item !== offer && wanted.every((word) => fold(`${item.title} ${companyName(item.company)}`).includes(word))).slice(0, 30)
      .map((item) => ({ key: item.id, label: item.title, note: `${companyName(item.company)}, ${cityName(item.city, locale)}`, lead: <CompanyMark id={item.company} size={28} /> }));
  }, [text, offer, other, locale]);
  return <Combobox label={label} placeholder={t.pickOffer} value={shown} onValue={(value) => { setText(value); if (!value) onPick(null); }} choices={choices} onPick={(choice) => { onPick(choice.key); setText(null); }} clearLabel={t.clear} empty={t.noOffer} icon="briefcase" />;
}

function pocket(offer: Offer) {
  return { uop: offer.uop ? employment(middle(offer.uop)).net : null, b2b: offer.b2b ? b2b(middle(offer.b2b)).net : null };
}

export function CompareApp({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const { skills } = useSkills();
  const stored = compareStore.use();
  const a = OFFER_BY_ID.get(stored[0] ?? '');
  const b = OFFER_BY_ID.get(stored[1] ?? '');
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const pair = ['a', 'b'].map((key) => params.get(key) ?? '').filter((id) => OFFER_BY_ID.has(id));
    if (pair.length === 2 && pair[0] !== pair[1]) compareStore.set(pair);
  }, []);
  const set = (next: (string | undefined | null)[]) => {
    const list = next.filter((id): id is string => Boolean(id));
    compareStore.set(list);
    history.replaceState(null, '', location.pathname + (list.length === 2 ? `?a=${list[0]}&b=${list[1]}` : ''));
  };
  const share = async () => {
    try { await navigator.clipboard.writeText(`${location.origin}${location.pathname}?a=${a!.id}&b=${b!.id}`); toast(t.copied); } catch { /* the address bar holds the same link */ }
  };

  const unit = PLN[locale];
  const both = a && b ? [a, b] : null;
  const money2 = both?.map(pocket);
  const best = money2 ? Math.max(...money2.flatMap((item) => [item.uop ?? 0, item.b2b ?? 0])) : 1;
  const shared = both ? new Set([...a!.must, ...a!.nice].filter((id) => b!.must.includes(id) || b!.nice.includes(id))) : new Set<string>();

  const rows: [string, (offer: Offer, index: number) => React.ReactNode][] = [
    [`B2B, ${t.net}`, (offer) => (offer.b2b ? <span className="num">{payRange(offer.b2b)} {unit}</span> : <span className="muted">{t.contractNone}</span>)],
    [`${CONTRACTS.uop[locale]}, ${t.gross}`, (offer) => (offer.uop ? <span className="num">{payRange(offer.uop)} {unit}</span> : <span className="muted">{t.contractNone}</span>)],
    [t.takeHome, (_, index) => (
      <div className="homes">{(['b2b', 'uop'] as const).map((key) => {
        const net = money2![index][key];
        const mine = net ?? 0;
        const other = money2![1 - index][key] ?? 0;
        return net === null ? null : (
          <div key={key} className="home">
            <p><span>{key === 'b2b' ? 'B2B' : t.employmentShort}</span><strong className="num">{money(net / 12)} {unit}</strong>{other > 0 && mine - other > 600 && <em>{t.better}</em>}</p>
            <div className={`homebar ${key}`}><span style={{ width: `${(net / best) * 100}%` }} /></div>
          </div>
        );
      })}</div>
    )],
    [t.paidLeave, (offer) => <>{offer.uop && <p>{t.employmentShort}: {t.leaveUop}</p>}{offer.b2b && <p>B2B: {t.leaveB2b.charAt(0).toLowerCase() + t.leaveB2b.slice(1)}</p>}</>],
    [t.level, (offer) => LEVELS[offer.level][locale]],
    [t.mode, (offer) => `${MODES[offer.mode][locale]}, ${cityName(offer.city, locale)}`],
    [t.yourMatch, (offer) => { const match = matchOffer(offer, skills); return <span className="matchline"><Bits have={match.have.length} all={offer.must.length} label="" /> {t.bits(match.have.length, offer.must.length)}</span>; }],
    [t.must, (offer) => <div className="chips">{offer.must.map((id) => <SkillChip key={id} id={id} locale={locale} state={skills.has(id) ? 'have' : 'missing'} />)}</div>],
    [t.nice, (offer) => <div className="chips">{offer.nice.map((id) => <SkillChip key={id} id={id} locale={locale} state={skills.has(id) ? 'have' : 'missing'} />)}</div>],
    [t.posted, (offer) => daysAgo(offer.days, locale)],
  ];

  return (
    <div className="compareapp">
      <div className="comparepick">
        <Picker label={t.first} offer={a} other={b} locale={locale} onPick={(id) => set([id, b?.id])} />
        <Button look="quiet" size={44} className="only" aria-label={t.swap} data-tip={t.swap} disabled={!both} onClick={() => set([b?.id, a?.id])}><Icon name="arrowsExchange" /></Button>
        <Picker label={t.second} offer={b} other={a} locale={locale} onPick={(id) => set([a?.id, id])} />
      </div>
      {both ? (
        <>
          <table className="comparetable">
            <thead><tr><td />{both.map((offer) => (
              <th key={offer.id} scope="col"><CompanyMark id={offer.company} size={44} /><a href={itemPath('offer', offer.id, locale)}>{offer.title}</a><span className="muted">{companyName(offer.company)}</span><SaveButton offer={offer} locale={locale} labelled /></th>
            ))}</tr></thead>
            <tbody>{rows.map(([label, cell]) => <tr key={label}><th scope="row">{label}</th>{both.map((offer, index) => <td key={offer.id}>{cell(offer, index)}</td>)}</tr>)}
              <tr><th scope="row">{t.sameSkills}</th><td colSpan={2}>{shared.size ? <div className="chips">{[...shared].map((id) => <SkillChip key={id} id={id} locale={locale} state={skills.has(id) ? 'have' : undefined} />)}</div> : <span className="muted">0</span>}</td></tr>
            </tbody>
          </table>
          <div className="comparefoot"><p className="hint"><strong>{t.assumptions}.</strong> {t.assumptionsText} {t.simplified}</p><div className="row"><Button size={36} icon="link" onClick={share}>{t.copyLink}</Button><LinkButton size={36} icon="calculator" href={`${PATHS.calculator[locale]}?${[both.find((offer) => offer.uop) && `uop=${middle(both.find((offer) => offer.uop)!.uop!)}`, both.find((offer) => offer.b2b) && `b2b=${middle(both.find((offer) => offer.b2b)!.b2b!)}`].filter(Boolean).join('&')}`}>{t.calculator}</LinkButton></div></div>
        </>
      ) : (
        <div className="none"><h2>{t.compareEmpty}</h2><p className="muted">{t.compareEmptyText}</p>
          <div className="pairs">{PAIRS.map((pair) => (
            <button key={pair[0]} type="button" className="pair" onClick={() => set(pair)}>
              {pair.map((id) => { const offer = OFFER_BY_ID.get(id)!; return <span key={id}><CompanyMark id={offer.company} size={36} /><span><strong>{offer.title}</strong><small>{companyName(offer.company)}</small></span></span>; })}
            </button>
          ))}</div>
        </div>
      )}
    </div>
  );
}
