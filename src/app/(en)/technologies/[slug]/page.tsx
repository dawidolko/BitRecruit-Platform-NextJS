/* English page of one tech. */
import { TopicPage } from '@/components/pages';
import { itemMeta, itemSlugs, slugToId } from '@/lib/pageMeta';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => itemSlugs('tech', 'en');
export const generateMetadata = async ({ params }: Props) => itemMeta('tech', slugToId('tech', (await params).slug, 'en'), 'en');
export default async function Route({ params }: Props) {
  return <TopicPage locale="en" kind="tech" id={slugToId('tech', (await params).slug, 'en')} />;
}
