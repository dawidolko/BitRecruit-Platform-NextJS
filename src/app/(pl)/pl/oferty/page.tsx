/* Polish list of offers. */
import { OffersPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('offers', 'pl');
export default function Route() {
  return <OffersPage locale="pl" />;
}
