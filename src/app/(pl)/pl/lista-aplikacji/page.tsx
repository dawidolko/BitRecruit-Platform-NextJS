/* Polish page of the tool: tracker. */
import { ToolPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('tracker', 'pl');
export default function Route() {
  return <ToolPage locale="pl" tool="tracker" />;
}
