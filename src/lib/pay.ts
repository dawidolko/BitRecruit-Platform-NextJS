/*
 * Simplified take-home pay in Poland for 2026: an employment contract against B2B.
 * Left out on purpose: joint filing, reliefs (under 26, returning, for children), PPK, VAT, sick leave.
 * The rates are printed on the calculator page together with these limits.
 */
export const RATES = {
  year: 2026,
  pension: 0.0976 + 0.015,
  sickness: 0.0245,
  /** Pension contributions stop above thirty average salaries a year. */
  pensionCap: 282_600,
  health: 0.09,
  costsPerMonth: 250,
  taxFree: 3_600,
  threshold: 120_000,
  low: 0.12,
  high: 0.32,
  zus: { full: 1926.76, small: 456.18, start: 0 },
  lumpHealth: [[60_000, 498.35], [300_000, 830.58], [Infinity, 1495.04]] as const,
  flatHealth: 0.049,
  flatHealthMin: 432.54,
  flatHealthLimit: 14_100,
  workDays: 252,
} as const;

export type Zus = keyof typeof RATES.zus;
export type TaxForm = 'lump12' | 'lump85' | 'flat';
export interface B2bOptions { tax: TaxForm; zus: Zus; daysOff: number; costs: number }
export const B2B_DEFAULTS: B2bOptions = { tax: 'lump12', zus: 'full', daysOff: 26, costs: 400 };

/** All amounts are for a whole year; `net` divided by twelve is the average month. */
export interface PayResult { gross: number; social: number; health: number; tax: number; costs: number; net: number }

export function employment(grossMonth: number): PayResult {
  const gross = Math.max(0, grossMonth) * 12;
  const social = Math.min(gross, RATES.pensionCap) * RATES.pension + gross * RATES.sickness;
  const health = (gross - social) * RATES.health;
  const base = Math.max(0, gross - social - RATES.costsPerMonth * 12);
  const tax = Math.max(0, Math.min(base, RATES.threshold) * RATES.low + Math.max(0, base - RATES.threshold) * RATES.high - RATES.taxFree);
  return { gross, social, health, tax, costs: 0, net: gross - social - health - tax };
}

export function b2b(invoiceMonth: number, options: B2bOptions = B2B_DEFAULTS): PayResult {
  // Days off are not invoiced, so a year of B2B is shorter than twelve full invoices.
  const worked = Math.max(0, 1 - options.daysOff / RATES.workDays);
  const gross = Math.max(0, invoiceMonth) * 12 * worked;
  if (!gross) return { gross: 0, social: 0, health: 0, tax: 0, costs: 0, net: 0 };
  const social = RATES.zus[options.zus] * 12;
  const costs = options.costs * 12;
  let health: number;
  let tax: number;
  if (options.tax === 'flat') {
    const income = Math.max(0, gross - costs - social);
    health = Math.max(income * RATES.flatHealth, RATES.flatHealthMin * 12);
    tax = Math.max(0, income - Math.min(health, RATES.flatHealthLimit)) * 0.19;
  } else {
    const base = Math.max(0, gross - social);
    health = RATES.lumpHealth.find(([limit]) => base <= limit)![1] * 12;
    tax = Math.max(0, base - health / 2) * (options.tax === 'lump12' ? 0.12 : 0.085);
  }
  return { gross, social, health, tax, costs, net: gross - social - health - tax - costs };
}

/** The monthly invoice that gives the same yearly take-home as an employment contract. */
export function equalInvoice(grossMonth: number, options: B2bOptions = B2B_DEFAULTS): number {
  const goal = employment(grossMonth).net;
  let low = 0;
  let high = 200_000;
  for (let i = 0; i < 40; i += 1) {
    const middle = (low + high) / 2;
    if (b2b(middle, options).net < goal) low = middle;
    else high = middle;
  }
  return Math.ceil(high / 50) * 50;
}

export const middle = (pay: readonly [number, number]) => (pay[0] + pay[1]) / 2;
