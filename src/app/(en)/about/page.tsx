/* English page about the project. */
import { AboutPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('about', 'en');
export default function Route() {
  return <AboutPage locale="en" />;
}
