import type { MetadataRoute } from 'next';
import { PRODUCT_DETAILS } from '@/lib/products-detail';

const siteUrl = 'https://artifexlabs.co';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = ['', '/company', '/products', '/career', '/contact', '/newsroom', '/partners'];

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
