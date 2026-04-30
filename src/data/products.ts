export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number | null;
  badge: string | null;
  category: string;
  sizes: string[];
  stock: Record<string, number>;
}

export const PRODUCTS: Product[] = [
  { id:1,  name:"The Elongé Coat",    price:485, oldPrice:null, badge:"New",  category:"Outerwear", sizes:["XS","S","M","L","XL","2X"], stock:{ XS:8, S:12, M:3, L:1, XL:6, "2X":9 } },
  { id:2,  name:"Inseam Maxi Dress",  price:265, oldPrice:320,  badge:"Sale", category:"Dresses",   sizes:["XS","S","M","L","XL"],      stock:{ XS:5, S:2, M:0, L:7, XL:4 } },
  { id:3,  name:"High-Rise Wide Leg", price:195, oldPrice:null, badge:null,   category:"Trousers",  sizes:["S","M","L","XL","2X"],      stock:{ S:10, M:8, L:2, XL:11, "2X":5 } },
  { id:4,  name:"Studio Blazer",      price:340, oldPrice:null, badge:"New",  category:"Workwear",  sizes:["XS","S","M","L"],           stock:{ XS:4, S:1, M:3, L:6 } },
  { id:5,  name:"Inseam Silk Slip",   price:220, oldPrice:260,  badge:null,   category:"Dresses",   sizes:["XS","S","M","L","XL"],      stock:{ XS:6, S:9, M:4, L:2, XL:7 } },
  { id:6,  name:"Tall Turtleneck",    price:145, oldPrice:null, badge:null,   category:"Tops",      sizes:["S","M","L","XL","2X"],      stock:{ S:15, M:12, L:8, XL:3, "2X":10 } },
  { id:7,  name:"Drape Midi Skirt",   price:175, oldPrice:null, badge:"New",  category:"Skirts",    sizes:["XS","S","M","L"],           stock:{ XS:7, S:5, M:2, L:9 } },
  { id:8,  name:"The Capsule Set",    price:520, oldPrice:680,  badge:"Sale", category:"Sets",      sizes:["S","M","L","XL"],           stock:{ S:3, M:1, L:4, XL:2 } },
  { id:9,  name:"Linen Wide Trouser", price:185, oldPrice:null, badge:null,   category:"Trousers",  sizes:["XS","S","M","L","XL"],      stock:{ XS:11, S:8, M:6, L:4, XL:7 } },
  { id:10, name:"Wrap Blouse",        price:135, oldPrice:160,  badge:"Sale", category:"Tops",      sizes:["S","M","L","XL","2X"],      stock:{ S:6, M:5, L:2, XL:8, "2X":4 } },
  { id:11, name:"Longline Cardigan",  price:210, oldPrice:null, badge:"New",  category:"Knitwear",  sizes:["XS","S","M","L"],           stock:{ XS:3, S:7, M:9, L:5 } },
  { id:12, name:"Tailored Short",     price:155, oldPrice:null, badge:null,   category:"Shorts",    sizes:["S","M","L","XL"],           stock:{ S:8, M:6, L:4, XL:3 } },
];
