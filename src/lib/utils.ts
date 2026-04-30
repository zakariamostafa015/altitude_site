import { REVIEWS } from '@/data/reviews';
import { Product } from '@/data/products';

export const avgRating = (id: number): string | null => {
  const r = REVIEWS[id];
  if (!r) return null;
  return (r.reduce((s, x) => s + x.rating, 0) / r.length).toFixed(1);
};

export const stockLevel = (product: Product, size: string): number | null => {
  if (!size || !product.stock) return null;
  return product.stock[size] ?? 0;
};

export const HUE = ["#2A1F10","#1A1020","#101A10","#141420","#1A1015","#101018","#1a1508","#1a1010","#181410","#0e1018","#101410","#14100a"];

export const getStockStatus = (product: Product, size: string): { cls: string; label: string } | null => {
  if (!size) return null;
  const qty = product.stock?.[size] ?? 5;
  if (qty === 0)  return { cls:"out", label:"Out of stock" };
  if (qty <= 3)   return { cls:"low", label:`Only ${qty} left` };
  return { cls:"in", label:"In stock" };
};
