/* Root layout of the Polish pages. */
import { Document, rootMetadata, rootViewport } from '../shell';

export const metadata = rootMetadata;
export const viewport = rootViewport;
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="pl">{children}</Document>;
}
