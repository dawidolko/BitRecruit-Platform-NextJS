/* Polish page of one guide. */
import { GuidePage } from '@/components/pages';
import { itemMeta, itemSlugs, slugToId } from '@/lib/pageMeta';
import type { GuideId } from '@/lib/routes';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => itemSlugs('guide', 'pl');
export const generateMetadata = async ({ params }: Props) => itemMeta('guide', slugToId('guide', (await params).slug, 'pl'), 'pl');
export default async function Route({ params }: Props) {
  return <GuidePage locale="pl" id={slugToId('guide', (await params).slug, 'pl') as GuideId} />;
}
