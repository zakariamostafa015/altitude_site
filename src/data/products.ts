export interface Product {
  id: number;
  slug: string;
  name: string;
  price: number;
  oldPrice: number | null;
  badge: string | null;
  category: string;
  seoTitle: string;
  seoDescription: string;
  inseamCm: number | null;
  sleeveFit: string;
  torsoFit: string;
  lengthType: string;
  tallFitTags: string[];
  fitNote: string;
  fabricCare: string;
  shippingReturns: string;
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

const tallFitByCategory: Record<string, Omit<Product, 'id' | 'slug' | 'name' | 'price' | 'oldPrice' | 'badge' | 'category' | 'seoTitle' | 'seoDescription' | 'sizes' | 'variants'>> = {
  Outerwear: {
    inseamCm: null,
    sleeveFit: "Extended wrist-covering sleeve",
    torsoFit: "Longline torso balance",
    lengthType: "Mid-thigh on tall frames",
    tallFitTags: ["Sleeves reach wrist", "Long torso cut", "173 cm+ pattern"],
    fitNote: "Built with extra sleeve length and a longer body so the coat keeps its intended line on tall proportions.",
    fabricCare: "Structured wool-blend feel. Dry clean recommended to preserve the longline shape.",
    shippingReturns: "Free returns with ALTITUDE's tall-fit confidence promise.",
  },
  Dresses: {
    inseamCm: 96,
    sleeveFit: "Clean shoulder and strap placement",
    torsoFit: "Lengthened body rise",
    lengthType: "True tall maxi or slip length",
    tallFitTags: ["No accidental midi", "Long torso cut", "True tall length"],
    fitNote: "Designed to keep dress length intentional on women 173 cm and above.",
    fabricCare: "Fluid woven finish. Hand wash cold or dry clean for best drape.",
    shippingReturns: "Free returns if the length does not match the tall-fit promise.",
  },
  Trousers: {
    inseamCm: 94,
    sleeveFit: "Not applicable",
    torsoFit: "High-rise tall balance",
    lengthType: "Full-length long inseam",
    tallFitTags: ["True tall inseam", "No ankle gap", "Long stride approved"],
    fitNote: "Cut with a long inseam and higher rise so the trouser breaks properly over shoes.",
    fabricCare: "Tailored woven fabric. Machine wash cold, hang to keep the long crease sharp.",
    shippingReturns: "Free returns if the inseam is not right for your height.",
  },
  Workwear: {
    inseamCm: null,
    sleeveFit: "Extended tailored sleeve",
    torsoFit: "Long torso structure",
    lengthType: "Balanced blazer line",
    tallFitTags: ["Sleeves reach wrist", "Long torso cut", "Boardroom length"],
    fitNote: "A tall-first blazer proportioned through sleeve, shoulder, and torso length.",
    fabricCare: "Structured suiting fabric. Dry clean recommended.",
    shippingReturns: "Free returns with fit support for sleeve and torso length.",
  },
  Tops: {
    inseamCm: null,
    sleeveFit: "Long sleeve coverage",
    torsoFit: "Extra torso length",
    lengthType: "Tuckable tall top",
    tallFitTags: ["Long torso cut", "Sleeves reach wrist", "Stays tucked"],
    fitNote: "Lengthened through the body and sleeves so it layers cleanly on taller frames.",
    fabricCare: "Soft knit or woven finish. Machine wash cold, lay flat to dry.",
    shippingReturns: "Free returns if sleeve or torso length misses the mark.",
  },
  Skirts: {
    inseamCm: 91,
    sleeveFit: "Not applicable",
    torsoFit: "Tall waist placement",
    lengthType: "True midi on tall frames",
    tallFitTags: ["True tall midi", "Tall waist balance", "173 cm+ pattern"],
    fitNote: "Keeps the intended midi line on long legs instead of sitting too high.",
    fabricCare: "Draped woven finish. Steam gently and hang between wears.",
    shippingReturns: "Free returns with tall-length confidence.",
  },
  Sets: {
    inseamCm: 93,
    sleeveFit: "Extended sleeve option",
    torsoFit: "Matched tall proportions",
    lengthType: "Full outfit proportion",
    tallFitTags: ["Complete tall look", "Long torso cut", "True tall inseam"],
    fitNote: "Top and bottom are proportioned together so the full outfit fits tall bodies as one system.",
    fabricCare: "Premium capsule fabrics. Wash cold or dry clean depending on colorway.",
    shippingReturns: "Free returns on the full look if the proportions are off.",
  },
  Knitwear: {
    inseamCm: null,
    sleeveFit: "Generous sleeve length",
    torsoFit: "Longline knit body",
    lengthType: "Extended layering length",
    tallFitTags: ["Longline layer", "Sleeves reach wrist", "Tall layering"],
    fitNote: "A longer knit layer designed to sit below the hip on tall frames.",
    fabricCare: "Soft knit. Wash cold, reshape, and lay flat to dry.",
    shippingReturns: "Free returns if the layer feels too cropped.",
  },
  Shorts: {
    inseamCm: 23,
    sleeveFit: "Not applicable",
    torsoFit: "Refined tall rise",
    lengthType: "Tailored longer short",
    tallFitTags: ["Tall rise", "Long-leg balance", "173 cm+ pattern"],
    fitNote: "A tailored short with enough rise and length to feel intentional on long legs.",
    fabricCare: "Tailored woven fabric. Machine wash cold and hang dry.",
    shippingReturns: "Free returns if the rise or length is not right.",
  },
};

const product = (
  id: number,
  slug: string,
  name: string,
  price: number,
  oldPrice: number | null,
  badge: string | null,
  category: string,
  seoTitle: string,
  seoDescription: string,
  sizes: string[],
  stock: Record<string, number>,
): Product => ({
  id,
  slug,
  name,
  price,
  oldPrice,
  badge,
  category,
  seoTitle,
  seoDescription,
  ...tallFitByCategory[category],
  sizes,
  variants: makeVariants(sizes, stock, id - 1),
});

export const PRODUCTS: Product[] = [
  product(1, "the-elonge-coat", "The Elonge Coat", 485, null, "New", "Outerwear", "Tall women's longline coat with extended sleeves", "A premium longline coat for tall women, cut from a 173 cm and above pattern with extended sleeves, longer proportion, and polished everyday structure.", ["XS", "S", "M", "L", "XL", "2X"], { XS: 8, S: 12, M: 3, L: 1, XL: 6, "2X": 9 }),
  product(2, "inseam-maxi-dress", "Inseam Maxi Dress", 265, 320, "Sale", "Dresses", "Maxi dress for tall women with true floor length", "A maxi dress for tall women that keeps the full-length silhouette on 173 cm and above bodies, with a longer skirt line and elegant tall-first drape.", ["XS", "S", "M", "L", "XL"], { XS: 5, S: 2, M: 0, L: 7, XL: 4 }),
  product(3, "high-rise-wide-leg", "High-Rise Wide Leg", 195, null, null, "Trousers", "Long inseam wide leg trousers for tall women", "High-rise wide leg trousers with long inseam proportions, designed for tall women who need the break, rise, and stride to feel intentional.", ["S", "M", "L", "XL", "2X"], { S: 10, M: 8, L: 2, XL: 11, "2X": 5 }),
  product(4, "studio-blazer", "Studio Blazer", 340, null, "New", "Workwear", "Tall women blazer with longer sleeves and torso", "A tailored blazer for tall women with longer sleeves, a balanced torso line, and structured workwear polish for women 173 cm and above.", ["XS", "S", "M", "L"], { XS: 4, S: 1, M: 3, L: 6 }),
  product(5, "inseam-silk-slip", "Inseam Silk Slip", 220, 260, null, "Dresses", "Tall silk slip dress with longer length", "A silk slip dress for tall women with a longer hemline and fluid proportions, made to fall elegantly without turning midi by accident.", ["XS", "S", "M", "L", "XL"], { XS: 6, S: 9, M: 4, L: 2, XL: 7 }),
  product(6, "tall-turtleneck", "Tall Turtleneck", 145, null, null, "Tops", "Tall turtleneck top with long sleeves", "A tall women's turtleneck with longer sleeves, added torso length, and clean layering proportions for everyday dressing.", ["S", "M", "L", "XL", "2X"], { S: 15, M: 12, L: 8, XL: 3, "2X": 10 }),
  product(7, "drape-midi-skirt", "Drape Midi Skirt", 175, null, "New", "Skirts", "Midi skirt proportioned for tall women", "A draped midi skirt built for tall proportions, keeping the intended line and movement on women 173 cm and above.", ["XS", "S", "M", "L"], { XS: 7, S: 5, M: 2, L: 9 }),
  product(8, "the-capsule-set", "The Capsule Set", 520, 680, "Sale", "Sets", "Tall women matching set with full-length proportion", "A matching set for tall women with longer lines through the top and bottom, designed as a complete tall-first capsule look.", ["S", "M", "L", "XL"], { S: 3, M: 1, L: 4, XL: 2 }),
  product(9, "linen-wide-trouser", "Linen Wide Trouser", 185, null, null, "Trousers", "Tall linen trousers with long inseam", "Breathable linen trousers for tall women with long inseam coverage, a high-rise waist, and an easy full-length drape.", ["XS", "S", "M", "L", "XL"], { XS: 11, S: 8, M: 6, L: 4, XL: 7 }),
  product(10, "wrap-blouse", "Wrap Blouse", 135, 160, "Sale", "Tops", "Tall wrap blouse with longer torso coverage", "A wrap blouse for tall women with extended torso coverage, balanced sleeve length, and polished styling for long proportions.", ["S", "M", "L", "XL", "2X"], { S: 6, M: 5, L: 2, XL: 8, "2X": 4 }),
  product(11, "longline-cardigan", "Longline Cardigan", 210, null, "New", "Knitwear", "Longline cardigan for tall women", "A longline cardigan for tall women with generous sleeve length, elongated layering, and a relaxed tall-first silhouette.", ["XS", "S", "M", "L"], { XS: 3, S: 7, M: 9, L: 5 }),
  product(12, "tailored-short", "Tailored Short", 155, null, null, "Shorts", "Tailored shorts proportioned for tall women", "Tailored shorts for tall women with a refined rise and length that feels intentional on 173 cm and above proportions.", ["S", "M", "L", "XL"], { S: 8, M: 6, L: 4, XL: 3 }),
];
