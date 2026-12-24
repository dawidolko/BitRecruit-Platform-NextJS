/* English page of the tool: compare. */
import { ToolPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('compare', 'en');
export default function Route() {
  return <ToolPage locale="en" tool="compare" />;
}
