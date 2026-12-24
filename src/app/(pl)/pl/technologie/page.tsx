/* Polish index of pages: techs. */
import { IndexPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('techs', 'pl');
export default function Route() {
  return <IndexPage locale="pl" kind="techs" />;
}
