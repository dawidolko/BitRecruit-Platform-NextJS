/* Polish page of one tech. */
import { TopicPage } from '@/components/pages';
import { itemMeta, itemSlugs, slugToId } from '@/lib/pageMeta';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => itemSlugs('tech', 'pl');
export const generateMetadata = async ({ params }: Props) => itemMeta('tech', slugToId('tech', (await params).slug, 'pl'), 'pl');
export default async function Route({ params }: Props) {
  return <TopicPage locale="pl" kind="tech" id={slugToId('tech', (await params).slug, 'pl')} />;
}
