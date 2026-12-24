/* English index of pages: guides. */
import { IndexPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('guides', 'en');
export default function Route() {
  return <IndexPage locale="en" kind="guides" />;
}
