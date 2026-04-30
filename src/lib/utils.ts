import { REVIEWS } from '@/data/reviews';
import { Product, ProductColorVariant } from '@/data/products';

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
