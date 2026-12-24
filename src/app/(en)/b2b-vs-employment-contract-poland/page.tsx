/* English page of the tool: calculator. */
import { ToolPage } from '@/components/pages';
import { mainMeta } from '@/lib/pageMeta';

export const metadata = mainMeta('calculator', 'en');
export default function Route() {
  return <ToolPage locale="en" tool="calculator" />;
}
