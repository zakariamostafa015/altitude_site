export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number | null;
  badge: string | null;
  category: string;
  sizes: string[];
  variants: Record<string, ProductColorVariant[]>;
}

export interface ProductColorVariant {
  name: string;
  value: string;
  stock: number;
  images: string[];
}

const COLORWAYS = [
  { name: "Espresso", value: "#2A1F10", slug: "espresso" },
  { name: "Ivory", value: "#F5F0E8", slug: "ivory" },
  { name: "Black", value: "#0A0808", slug: "black" },
  { name: "Sage", value: "#6F7A5F", slug: "sage" },
  { name: "Mulberry", value: "#5A2438", slug: "mulberry" },
  { name: "Oat", value: "#C8B89A", slug: "oat" },
];

const makeVariants = (sizes: string[], stock: Record<string, number>, offset: number): Record<string, ProductColorVariant[]> =>
  sizes.reduce<Record<string, ProductColorVariant[]>>((acc, size, sizeIndex) => {
    const baseStock = stock[size] ?? 0;
    const colors = [0, 1, 2].map((step) => COLORWAYS[(offset + sizeIndex + step) % COLORWAYS.length]);
    acc[size] = colors.map((color, colorIndex) => ({
      name: color.name,
      value: color.value,
      stock: Math.max(0, baseStock - colorIndex * 2),
      images: [
        `/products/${size.toLowerCase()}-${color.slug}-front.jpg`,
        `/products/${size.toLowerCase()}-${color.slug}-side.jpg`,
      ],
    }));
    return acc;
  }, {});

const product = (
  id: number,
  name: string,
  price: number,
  oldPrice: number | null,
  badge: string | null,
  category: string,
  sizes: string[],
  stock: Record<string, number>,
): Product => ({
  id,
  name,
  price,
  oldPrice,
  badge,
  category,
  sizes,
  variants: makeVariants(sizes, stock, id - 1),
});

export const PRODUCTS: Product[] = [
  product(1, "The Elonge Coat", 485, null, "New", "Outerwear", ["XS", "S", "M", "L", "XL", "2X"], { XS: 8, S: 12, M: 3, L: 1, XL: 6, "2X": 9 }),
  product(2, "Inseam Maxi Dress", 265, 320, "Sale", "Dresses", ["XS", "S", "M", "L", "XL"], { XS: 5, S: 2, M: 0, L: 7, XL: 4 }),
  product(3, "High-Rise Wide Leg", 195, null, null, "Trousers", ["S", "M", "L", "XL", "2X"], { S: 10, M: 8, L: 2, XL: 11, "2X": 5 }),
  product(4, "Studio Blazer", 340, null, "New", "Workwear", ["XS", "S", "M", "L"], { XS: 4, S: 1, M: 3, L: 6 }),
  product(5, "Inseam Silk Slip", 220, 260, null, "Dresses", ["XS", "S", "M", "L", "XL"], { XS: 6, S: 9, M: 4, L: 2, XL: 7 }),
  product(6, "Tall Turtleneck", 145, null, null, "Tops", ["S", "M", "L", "XL", "2X"], { S: 15, M: 12, L: 8, XL: 3, "2X": 10 }),
  product(7, "Drape Midi Skirt", 175, null, "New", "Skirts", ["XS", "S", "M", "L"], { XS: 7, S: 5, M: 2, L: 9 }),
  product(8, "The Capsule Set", 520, 680, "Sale", "Sets", ["S", "M", "L", "XL"], { S: 3, M: 1, L: 4, XL: 2 }),
  product(9, "Linen Wide Trouser", 185, null, null, "Trousers", ["XS", "S", "M", "L", "XL"], { XS: 11, S: 8, M: 6, L: 4, XL: 7 }),
  product(10, "Wrap Blouse", 135, 160, "Sale", "Tops", ["S", "M", "L", "XL", "2X"], { S: 6, M: 5, L: 2, XL: 8, "2X": 4 }),
  product(11, "Longline Cardigan", 210, null, "New", "Knitwear", ["XS", "S", "M", "L"], { XS: 3, S: 7, M: 9, L: 5 }),
  product(12, "Tailored Short", 155, null, null, "Shorts", ["S", "M", "L", "XL"], { S: 8, M: 6, L: 4, XL: 3 }),
];
