/* English index of pages: techs. */
import { IndexPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('techs', 'en');
export default function Route() {
  return <IndexPage locale="en" kind="techs" />;
}
