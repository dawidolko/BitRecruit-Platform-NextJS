'use client';
/* Employment contract against B2B: both amounts and the assumptions can be changed, the result is counted at once. */
import { useEffect, useMemo, useState } from 'react';
import { CONTRACTS, money } from '@/lib/labels';
import { b2b, B2B_DEFAULTS, employment, equalInvoice, type B2bOptions, type PayResult, type TaxForm, type Zus } from '@/lib/pay';
import type { Contract, Locale } from '@/lib/types';
import { PLN, UI } from '@/lib/ui';
import { RangeField, Segmented } from './ui/Fields';
import { Button } from './ui/Button';
import { Select } from './ui/Select';

const PARTS = ['net', 'social', 'health', 'tax', 'costs'] as const;

export function PayBar({ result, of, label }: { result: PayResult; of: number; label: string }) {
  return <div className="paybar" role="img" aria-label={label}>{PARTS.map((part) => (result[part] > 0 ? <span key={part} className={part} style={{ width: `${(result[part] / of) * 100}%` }} /> : null))}</div>;
}

export function Calculator({ locale }: { locale: Locale }) {
  const t = UI[locale];
  const unit = PLN[locale];
  const [gross, setGross] = useState(15000);
  const [invoice, setInvoice] = useState(20000);
  const [options, setOptions] = useState<B2bOptions>(B2B_DEFAULTS);
  // An offer can open the calculator with its own amounts.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const read = (key: string) => { const value = Number(params.get(key)); return value >= 4000 && value <= 60000 ? value : null; };
    const u = read('uop');
    const b = read('b2b');
    if (u) setGross(u);
    if (b) setInvoice(b);
  }, []);
  const uop = useMemo(() => employment(gross), [gross]);
  const own = useMemo(() => b2b(invoice, options), [invoice, options]);
  const equal = useMemo(() => equalInvoice(gross, options), [gross, options]);
  const difference = (own.net - uop.net) / 12;
  const verdict = Math.abs(difference) < 50 ? t.same : difference > 0 ? t.b2bWins(money(difference)) : t.uopWins(money(-difference));
  const most = Math.max(uop.gross, own.gross);
  const names = { net: t.left, social: t.social, health: t.health, tax: t.taxRow, costs: t.costsRow };
  const describe = (result: PayResult) => PARTS.map((part) => `${names[part]} ${money(result[part])} ${unit}`).join(', ');
  const sides: [Contract, PayResult][] = [['uop', uop], ['b2b', own]];

  return (
    <div className="calc">
      <div className="calcform">
        <RangeField label={t.calcUop} value={gross} min={5000} max={40000} step={100} unit={unit} onChange={setGross} />
        <RangeField label={t.calcB2b} value={invoice} min={5000} max={50000} step={100} unit={unit} onChange={setInvoice} />
        <hr />
        <Segmented label={t.tax} stretch value={options.tax} onChange={(tax: TaxForm) => setOptions({ ...options, tax })} options={(['lump12', 'lump85', 'flat'] as const).map((value) => ({ value, label: t.taxes[value] }))} />
        <Select label={t.zus} value={options.zus} onChange={(zus: Zus) => setOptions({ ...options, zus })} options={(['full', 'small', 'start'] as const).map((value) => ({ value, label: t.zusOptions[value] }))} />
        <RangeField label={t.daysOff} value={options.daysOff} min={0} max={60} step={1} unit={t.days} onChange={(daysOff) => setOptions({ ...options, daysOff })} />
        <RangeField label={t.costs} value={options.costs} min={0} max={5000} step={50} unit={unit} onChange={(costs) => setOptions({ ...options, costs })} />
        <div className="equal"><p>{t.equal(money(equal))}</p><Button size={36} onClick={() => setInvoice(Math.min(50000, Math.max(5000, equal)))}>{t.equalSet}</Button></div>
      </div>
      <div className="calcresult">
        <p className="verdict wide-type" role="status">{verdict}</p>
        {sides.map(([key, result]) => (
          <div key={key} className="side">
            <p><span>{CONTRACTS[key][locale]}<small>{t.takeHome}</small></span><strong className="num">{money(result.net / 12)}&nbsp;{unit}</strong></p>
            <PayBar result={result} of={most} label={`${CONTRACTS[key][locale]}: ${describe(result)}`} />
          </div>
        ))}
        <ul className="legend">{PARTS.map((part) => <li key={part}><i className={part} />{names[part]}</li>)}</ul>
        <div className="tablebox"><table>
          <caption>{t.breakdown}, {unit}</caption>
          <thead><tr><th scope="col">{t.item}</th><th scope="col">{t.employmentShort}</th><th scope="col">B2B</th></tr></thead>
          <tbody>
            {(['gross', 'social', 'health', 'tax', 'costs', 'net'] as const).map((key) => <tr key={key} className={key === 'net' ? 'sum' : undefined}><th scope="row">{key === 'gross' ? t.total : names[key]}</th><td className="num">{key !== 'gross' && key !== 'net' && uop[key] ? '−' : ''}{money(uop[key])}</td><td className="num">{key !== 'gross' && key !== 'net' && own[key] ? '−' : ''}{money(own[key])}</td></tr>)}
          </tbody>
        </table></div>
        <p className="hint">{t.simplified}</p>
      </div>
    </div>
  );
}
