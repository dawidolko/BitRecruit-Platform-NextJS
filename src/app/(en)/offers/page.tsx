/* English list of offers. */
import { OffersPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('offers', 'en');
export default function Route() {
  return <OffersPage locale="en" />;
}
