/* Polish index of pages: roles. */
import { IndexPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('roles', 'pl');
export default function Route() {
  return <IndexPage locale="pl" kind="roles" />;
}
