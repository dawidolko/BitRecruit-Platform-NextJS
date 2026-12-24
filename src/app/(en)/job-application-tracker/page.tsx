/* English page of the tool: tracker. */
import { ToolPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('tracker', 'en');
export default function Route() {
  return <ToolPage locale="en" tool="tracker" />;
}
