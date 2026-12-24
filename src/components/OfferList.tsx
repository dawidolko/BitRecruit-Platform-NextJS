'use client';
/* A few chosen offers on content pages, marked with the visitor's skills. */
import { OFFER_BY_ID } from '@/lib/offers';
import type { Locale } from '@/lib/types';
import { OfferCard } from './OfferCard';
import { useSkills } from './Skills';

export function OfferList({ locale, ids }: { locale: Locale; ids: string[] }) {
  const { skills } = useSkills();
  return <div className="offerlist">{ids.map((id) => <OfferCard key={id} offer={OFFER_BY_ID.get(id)!} locale={locale} skills={skills} variant="row" />)}</div>;
}
