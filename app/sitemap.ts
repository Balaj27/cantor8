import type { MetadataRoute } from 'next';
import { PRODUCT_DETAILS } from '@/lib/products-detail';
import { DSAT_BEES_CASE_STUDY } from '@/lib/dsat-bees';

const siteUrl = 'https://artifexlabs.co';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = ['', '/company', '/products', '/career', '/contact', '/newsroom', '/partners', DSAT_BEES_CASE_STUDY.href];

  return [
    ...pages.map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified,
      changeFrequency: path === '' ? ('weekly' as const) : ('monthly' as const),
      priority: path === '' ? 1 : 0.8,
    })),
    ...PRODUCT_DETAILS.map(({ slug }) => ({
      url: `${siteUrl}/product/${slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
