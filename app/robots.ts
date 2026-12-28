import type { MetadataRoute } from 'next';
import { site } from './store';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: site + 'sitemap.xml' };
}
