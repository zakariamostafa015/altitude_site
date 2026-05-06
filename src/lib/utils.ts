import { REVIEWS } from '@/data/reviews';
import { Product, ProductColorVariant, PRODUCTS } from '@/data/products';
import { CATEGORIES, COLLECTIONS, LOOKBOOK } from '@/data/constants';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://altitude-fashion.com';

export const absoluteUrl = (path: string): string =>
  new URL(path, SITE_URL).toString();

export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find(product => product.slug === slug);

export const getCategoryBySlug = (slug: string) =>
  CATEGORIES.find(category => category.slug === slug);

export const getCollectionBySlug = (slug: string) =>
  COLLECTIONS.find(collection => collection.slug === slug);

export const getLookbookBySlug = (slug: string) =>
  LOOKBOOK.find(look => look.slug === slug);

export const getProductsByCategorySlug = (slug: string): Product[] => {
  const category = getCategoryBySlug(slug);
  if (!category || category.name === 'All') return [];
  return PRODUCTS.filter(product => product.category === category.name);
};

export interface FitProfile {
  heightCm: string;
  inseamCm: string;
  usualSize: string;
  fitPreference: 'Relaxed' | 'Tailored' | 'Fitted';
  mainIssue: 'Sleeves' | 'Torso' | 'Inseam' | 'All-over length';
}

export const emptyFitProfile: FitProfile = {
  heightCm: '',
  inseamCm: '',
  usualSize: 'M',
  fitPreference: 'Tailored',
  mainIssue: 'Inseam',
};

export const getFitMessage = (product: Product, profile: FitProfile | null): string => {
  if (!profile || !profile.heightCm) return product.tallFitTags[0] || '173 cm+ pattern';

  const height = Number(profile.heightCm);
  const inseam = Number(profile.inseamCm);

  if (product.inseamCm && inseam && Math.abs(product.inseamCm - inseam) <= 2) {
    return `Strong match for your ${inseam} cm inseam`;
  }

  if (profile.mainIssue === 'Sleeves' && product.sleeveFit !== 'Not applicable') {
    return product.sleeveFit;
  }

  if (profile.mainIssue === 'Torso') {
    return product.torsoFit;
  }

  if (height >= 185) {
    return `Best reviewed for ${height} cm tall proportions`;
  }

  if (profile.fitPreference === 'Relaxed') {
    return `Relaxed-friendly: ${product.lengthType}`;
  }

  return product.fitNote;
};

export const getReviewFitSummary = (reviews: { fitRating?: string; heightRange?: string }[]): string => {
  if (reviews.length === 0) return 'No fit reviews yet';

  const trueLengthCount = reviews.filter(review => review.fitRating === 'True length').length;
  const commonRange = reviews.reduce<Record<string, number>>((acc, review) => {
    if (!review.heightRange) return acc;
    acc[review.heightRange] = (acc[review.heightRange] || 0) + 1;
    return acc;
  }, {});
  const topRange = Object.entries(commonRange).sort((a, b) => b[1] - a[1])[0]?.[0];

  if (topRange && trueLengthCount > 0) {
    return `Most helpful from women ${topRange}. Rated true length by ${trueLengthCount} tall shopper${trueLengthCount === 1 ? '' : 's'}.`;
  }

  return `${reviews.length} tall fit review${reviews.length === 1 ? '' : 's'} available`;
};

export const avgRating = (id: number): string | null => {
  const r = REVIEWS[id];
  if (!r) return null;
  return (r.reduce((s, x) => s + x.rating, 0) / r.length).toFixed(1);
};

export const getColorsForSize = (product: Product, size: string | null): ProductColorVariant[] => {
  if (!size) return [];
  return product.variants[size] || [];
};

export const getDefaultSize = (product: Product): string =>
  product.sizes.find(size => getColorsForSize(product, size).some(color => color.stock > 0)) || product.sizes[0] || "M";

export const getDefaultColor = (product: Product, size: string | null): ProductColorVariant | null => {
  const colors = getColorsForSize(product, size);
  return colors.find(color => color.stock > 0) || colors[0] || null;
};

export const getSelectedColor = (product: Product, size: string | null, colorName: string | null): ProductColorVariant | null => {
  const colors = getColorsForSize(product, size);
  return colors.find(color => color.name === colorName) || getDefaultColor(product, size);
};

export const stockLevel = (product: Product, size: string | null, colorName?: string | null): number | null => {
  if (!size) return null;
  if (colorName) return getSelectedColor(product, size, colorName)?.stock ?? 0;
  return getColorsForSize(product, size).reduce((sum, color) => sum + color.stock, 0);
};

export const HUE = ["#2A1F10","#1A1020","#101A10","#141420","#1A1015","#101018","#1a1508","#1a1010","#181410","#0e1018","#101410","#14100a"];

export const getStockStatus = (product: Product, size: string | null, colorName?: string | null): { cls: string; label: string } | null => {
  if (!size) return null;
  const qty = stockLevel(product, size, colorName) ?? 0;
  if (qty === 0)  return { cls:"out", label:"Out of stock" };
  if (qty <= 3)   return { cls:"low", label:`Only ${qty} left` };
  return { cls:"in", label:"In stock" };
};
