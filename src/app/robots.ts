/* robots.txt. Offer pages stay open to crawlers, so that they can read the noindex mark on them. */
import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/routes';

export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE}/sitemap.xml` };
}
