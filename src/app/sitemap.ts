import type { MetadataRoute } from 'next';
import { pageInfo, services, projects, articles } from '@/lib/content';
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL;
  if (!origin) return [];
  return [
    ...Object.keys(pageInfo),
    ...services.map((s) => 'services/' + s.slug),
    ...projects.map((p) => 'work/' + p.slug),
    ...articles.map((a) => 'insights/' + a.slug),
  ].map((p) => ({ url: origin + '/' + p }));
}
