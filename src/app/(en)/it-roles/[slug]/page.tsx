/* English page of one role. */
import { TopicPage } from '@/components/pages';
import { itemMeta, itemSlugs, slugToId } from '@/lib/pageMeta';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => itemSlugs('role', 'en');
export const generateMetadata = async ({ params }: Props) => itemMeta('role', slugToId('role', (await params).slug, 'en'), 'en');
export default async function Route({ params }: Props) {
  return <TopicPage locale="en" kind="role" id={slugToId('role', (await params).slug, 'en')} />;
}
