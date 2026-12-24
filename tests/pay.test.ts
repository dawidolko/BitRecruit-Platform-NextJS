/* The pay calculator: known amounts, the parts adding up and the invoice that equals an employment contract. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { b2b, B2B_DEFAULTS, employment, equalInvoice, RATES } from '@/lib/pay';

const near = (value: number, wanted: number, margin: number) => assert.ok(Math.abs(value - wanted) <= margin, `${value} is not within ${margin} of ${wanted}`);

test('an employment contract below the caps gives the take-home known from payslips', () => {
  near(employment(10000).net / 12, 7147, 3);
  near(employment(6000).net / 12, 4420, 5);
});

test('all parts add up to the gross amount', () => {
  for (const amount of [3000, 9500, 25000, 45000]) {
    const uop = employment(amount);
    near(uop.net + uop.social + uop.health + uop.tax, uop.gross, 0.01);
    for (const tax of ['lump12', 'lump85', 'flat'] as const) {
      const own = b2b(amount, { ...B2B_DEFAULTS, tax });
      near(own.net + own.social + own.health + own.tax + own.costs, own.gross, 0.01);
    }
  }
});

test('pension contributions stop growing above the yearly cap', () => {
  const atCap = RATES.pensionCap / 12;
  const more = employment(atCap + 1000).social - employment(atCap).social;
  near(more, 12000 * RATES.sickness, 0.01);
});

test('days off shorten the year of invoices', () => {
  const all = b2b(20000, { ...B2B_DEFAULTS, daysOff: 0 });
  assert.equal(all.gross, 240000);
  assert.ok(b2b(20000).gross < all.gross);
  assert.equal(b2b(0).net, 0);
});

test('the equal invoice gives the same take-home and is the smallest one that does', () => {
  for (const gross of [8000, 15000, 24000]) {
    const invoice = equalInvoice(gross);
    assert.ok(b2b(invoice).net >= employment(gross).net - 1);
    assert.ok(b2b(invoice - 100).net < employment(gross).net);
  }
});
