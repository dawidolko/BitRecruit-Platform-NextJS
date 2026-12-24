/* English index of pages: roles. */
import { IndexPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('roles', 'en');
export default function Route() {
  return <IndexPage locale="en" kind="roles" />;
}
