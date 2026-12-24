/* English home page. */
import { HomePage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('home', 'en');
export default function Route() {
  return <HomePage locale="en" />;
}
