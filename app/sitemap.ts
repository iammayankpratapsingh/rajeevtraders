import type { MetadataRoute } from 'next';
import { site } from './store';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site, images: [site + 'materials.png'] }];
}
