/* Polish page of one offer. */
import { OfferPage } from '@/components/pages';
import { itemMeta, itemSlugs, slugToId } from '@/lib/pageMeta';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => itemSlugs('offer', 'pl');
export const generateMetadata = async ({ params }: Props) => itemMeta('offer', slugToId('offer', (await params).slug, 'pl'), 'pl');
export default async function Route({ params }: Props) {
  return <OfferPage locale="pl" id={slugToId('offer', (await params).slug, 'pl')} />;
}
