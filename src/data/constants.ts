export const PROMO_CODES: Record<string, number> = { TALL10: 10, ALTITUDE15: 15, NEWSEASON: 20 };

export const CURRENCIES = [
  { code: "USD", symbol: "$", rate: 1 },
  { code: "EUR", symbol: "EUR", rate: 0.92 },
  { code: "GBP", symbol: "GBP", rate: 0.79 },
  { code: "AED", symbol: "AED", rate: 3.67 },
  { code: "EGP", symbol: "EGP", rate: 49.5 },
  { code: "SAR", symbol: "SAR", rate: 3.75 },
];

export interface Currency {
  code: string;
  symbol: string;
  rate: number;
}

export const STATIC_PAGES = [
  { name: "Collections", slug: "collections", path: "/#collections" },
  { name: "Shop", slug: "shop", path: "/#shop" },
  { name: "Lookbook", slug: "lookbook", path: "/#lookbook" },
  { name: "Size Guide", slug: "size-guide", path: "/#size-guide" },
  { name: "Editorial", slug: "editorial", path: "/#editorial" },
  { name: "Fit Promise", slug: "fit-promise", path: "/#fit-promise" },
  { name: "Why Tall-First", slug: "why-tall-first", path: "/#why-tall-first" },
];

export interface StaticPage {
  name: string;
  slug: string;
  path: string;
}

export const OUTFIT_PIECES = {
  Tops: [1, 6, 10],
  Bottoms: [3, 7, 9, 12],
  Layers: [1, 4, 10],
  Dresses: [2, 5],
};

export const LOOKBOOK = [
  { id: 1, slug: "urban-refined", title: "Urban Refined", mood: "City Mornings", palette: ["#1A1208", "#C9A96E", "#2A2018"], products: [4, 3, 6] },
  { id: 2, slug: "evening-elevation", title: "Evening Elevation", mood: "After Dark", palette: ["#14081A", "#9A6EC9", "#1A0E14"], products: [2, 5, 7] },
  { id: 3, slug: "studio-hours", title: "Studio Hours", mood: "Work, Elevated", palette: ["#081014", "#6E9AC9", "#0E1418"], products: [4, 3, 8] },
  { id: 4, slug: "weekend-edit", title: "Weekend Edit", mood: "Effortless Days", palette: ["#101808", "#6EC98A", "#0E1410"], products: [6, 9, 7] },
  { id: 5, slug: "resort-capsule", title: "Resort Capsule", mood: "Sun & Linen", palette: ["#1A1608", "#C9C46E", "#1A1A08"], products: [1, 5, 12] },
  { id: 6, slug: "the-power-look", title: "The Power Look", mood: "Statement Dressing", palette: ["#140810", "#C96E8A", "#180810"], products: [4, 7, 11] },
];

export interface LookbookItem {
  id: number;
  slug: string;
  title: string;
  mood: string;
  palette: string[];
  products: number[];
}

export const SIZE_QUIZ = [
  { q: "How tall are you?", key: "height", options: ["173-178 cm", "178-183 cm", "183-188 cm", "188 cm+"] },
  { q: "What is your build?", key: "build", options: ["Slender", "Athletic", "Curvy", "Full-Figured"] },
  { q: "Your usual fit issue?", key: "concern", options: ["Torso too short", "Inseam too short", "Both issues", "Just the inseam"] },
  { q: "Preferred fit style?", key: "fit", options: ["Relaxed & Flowing", "Tailored & Structured", "Fitted & Sleek", "Mix of both"] },
];

export interface QuizQuestion {
  q: string;
  key: string;
  options: string[];
}

export const SIZES_TABLE = [
  { label: "XS", height: "173-178 cm", chest: "81-84 cm", waist: "61-64 cm", inseam: "89 cm" },
  { label: "S", height: "173-183 cm", chest: "86-89 cm", waist: "66-69 cm", inseam: "91 cm" },
  { label: "M", height: "178-185 cm", chest: "91-94 cm", waist: "71-74 cm", inseam: "93 cm" },
  { label: "L", height: "180-188 cm", chest: "97-102 cm", waist: "76-81 cm", inseam: "94 cm" },
  { label: "XL", height: "183-191 cm", chest: "104-109 cm", waist: "84-89 cm", inseam: "95 cm" },
  { label: "2X", height: "185-193 cm", chest: "112-117 cm", waist: "91-97 cm", inseam: "97 cm" },
];

export interface SizeTableRow {
  label: string;
  height: string;
  chest: string;
  waist: string;
  inseam: string;
}

export const CATEGORIES = [
  { name: "All", slug: "all" },
  { name: "Dresses", slug: "tall-dresses" },
  { name: "Trousers", slug: "tall-trousers" },
  { name: "Tops", slug: "tall-tops" },
  { name: "Outerwear", slug: "tall-outerwear" },
  { name: "Workwear", slug: "tall-workwear" },
  { name: "Skirts", slug: "tall-skirts" },
  { name: "Sets", slug: "tall-sets" },
  { name: "Knitwear", slug: "tall-knitwear" },
  { name: "Shorts", slug: "tall-shorts" },
];

export interface Category {
  name: string;
  slug: string;
}

export const SORT_OPTIONS = ["Featured", "Price: Low-High", "Price: High-Low", "New Arrivals", "Sale Items"];

export const IG_POSTS = [
  { id: 1, caption: "The Elonge Coat in morning light", likes: 1420, tag: "@altitude.official" },
  { id: 2, caption: "Wide leg. Full stride.", likes: 982, tag: "@priya.tall" },
  { id: 3, caption: "Studio Blazer, boardroom ready", likes: 2104, tag: "@altitude.official" },
  { id: 4, caption: "Silk slip. Rooftop. Golden hour.", likes: 1873, tag: "@charlotte.w" },
  { id: 5, caption: "Trousers that break right", likes: 3210, tag: "@amara.d" },
  { id: 6, caption: "The Capsule Set, worn three ways", likes: 1564, tag: "@altitude.official" },
];

export interface IgPost {
  id: number;
  caption: string;
  likes: number;
  tag: string;
}

export const COLLECTIONS = [
  { id: 1, slug: "resort-26", name: "Resort '26", tag: "Limited Edition" },
  { id: 2, slug: "the-everyday", name: "The Everyday", tag: "Wardrobe Staples" },
  { id: 3, slug: "apres-studio", name: "Apres Studio", tag: "Workwear Reimagined" },
  { id: 4, slug: "eveningwear", name: "Eveningwear", tag: "For the long occasion" },
];

export interface Collection {
  id: number;
  slug: string;
  name: string;
  tag: string;
}
