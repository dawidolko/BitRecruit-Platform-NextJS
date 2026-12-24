/* English page of one offer. */
import { OfferPage } from '@/components/pages';
import { itemMeta, itemSlugs, slugToId } from '@/lib/pageMeta';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => itemSlugs('offer', 'en');
export const generateMetadata = async ({ params }: Props) => itemMeta('offer', slugToId('offer', (await params).slug, 'en'), 'en');
export default async function Route({ params }: Props) {
  return <OfferPage locale="en" id={slugToId('offer', (await params).slug, 'en')} />;
}
