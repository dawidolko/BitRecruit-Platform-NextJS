/* Polish page of the tool: calculator. */
import { ToolPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('calculator', 'pl');
export default function Route() {
  return <ToolPage locale="pl" tool="calculator" />;
}
