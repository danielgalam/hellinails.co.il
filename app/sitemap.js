import { treatments } from '@/lib/treatments';
import { siteUrl } from '@/lib/site';

export default function sitemap() {
  return [
    { url: siteUrl, priority: 1 },
    ...treatments.map((t) => ({ url: `${siteUrl}/treatments/${t.slug}`, priority: 0.8 })),
    { url: `${siteUrl}/accesability`, priority: 0.2 },
  ];
}
