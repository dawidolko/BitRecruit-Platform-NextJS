'use client';
/* A few chosen offers on content pages, marked with the visitor's skills. */
import { OFFER_BY_ID } from '@/lib/offers';
import type { Locale } from '@/lib/types';
import { OfferCard } from './OfferCard';
import { useSkills } from './Skills';

export function OfferList({ locale, ids, tiles }: { locale: Locale; ids: string[]; tiles?: boolean }) {
  const { skills } = useSkills();
  return <div className={tiles ? 'offertiles' : 'offerlist'}>{ids.map((id) => <OfferCard key={id} offer={OFFER_BY_ID.get(id)!} locale={locale} skills={skills} variant={tiles ? 'tile' : 'row'} />)}</div>;
}
