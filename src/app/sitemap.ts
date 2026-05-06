import type { MetadataRoute } from 'next';
import { CATEGORIES, COLLECTIONS, LOOKBOOK, STATIC_PAGES } from '@/data/constants';
import { PRODUCTS } from '@/data/products';
import { absoluteUrl } from '@/lib/utils';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    { url: absoluteUrl('/'), lastModified: now, changeFrequency: 'weekly' as const, priority: 1 },
    ...STATIC_PAGES.map(page => ({
      url: absoluteUrl(page.path),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];

  const categoryRoutes = CATEGORIES
    .filter(category => category.slug !== 'all')
    .map(category => ({
      url: absoluteUrl(`/categories/${category.slug}`),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

  const productRoutes = PRODUCTS.map(product => ({
    url: absoluteUrl(`/products/${product.slug}`),
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const collectionRoutes = COLLECTIONS.map(collection => ({
    url: absoluteUrl(`/collections/${collection.slug}`),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const lookbookRoutes = LOOKBOOK.map(look => ({
    url: absoluteUrl(`/lookbook/${look.slug}`),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...productRoutes,
    ...collectionRoutes,
    ...lookbookRoutes,
  ];
}
