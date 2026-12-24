/* Polish index of pages: guides. */
import { IndexPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('guides', 'pl');
export default function Route() {
  return <IndexPage locale="pl" kind="guides" />;
}
