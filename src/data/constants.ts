export const PROMO_CODES: Record<string, number> = { "TALL10": 10, "ALTITUDE15": 15, "NEWSEASON": 20 };

export const CURRENCIES = [
  { code:"USD", symbol:"$",  rate:1 },
  { code:"EUR", symbol:"€",  rate:0.92 },
  { code:"GBP", symbol:"£",  rate:0.79 },
  { code:"AED", symbol:"د.إ",rate:3.67 },
  { code:"EGP", symbol:"E£", rate:49.5 },
  { code:"SAR", symbol:"﷼",  rate:3.75 },
];

export interface Currency {
  code: string;
  symbol: string;
  rate: number;
}

export const OUTFIT_PIECES = {
  Tops:    [1, 6, 10],
  Bottoms: [3, 7, 9, 12],
  Layers:  [1, 4, 10],
  Dresses: [2, 5],
};

export const LOOKBOOK = [
  { id:1, title:"Urban Refined",      mood:"City Mornings",      palette:["#1A1208","#C9A96E","#2A2018"], products:[4,3,6] },
  { id:2, title:"Evening Elevation",  mood:"After Dark",         palette:["#14081A","#9A6EC9","#1A0E14"], products:[2,5,7] },
  { id:3, title:"Studio Hours",       mood:"Work, Elevated",     palette:["#081014","#6E9AC9","#0E1418"], products:[4,3,8] },
  { id:4, title:"Weekend Edit",       mood:"Effortless Days",    palette:["#101808","#6EC98A","#0E1410"], products:[6,9,7] },
  { id:5, title:"Resort Capsule",     mood:"Sun & Linen",        palette:["#1A1608","#C9C46E","#1A1A08"], products:[1,5,12] },
  { id:6, title:"The Power Look",     mood:"Statement Dressing", palette:["#140810","#C96E8A","#180810"], products:[4,7,11] },
];

export interface LookbookItem {
  id: number;
  title: string;
  mood: string;
  palette: string[];
  products: number[];
}

export const SIZE_QUIZ = [
  { q:"How tall are you?",    key:"height",  options:["173-178 cm","178-183 cm","183-188 cm","188 cm+"] },
  { q:"What is your build?",  key:"build",   options:["Slender","Athletic","Curvy","Full-Figured"] },
  { q:"Your usual fit issue?",key:"concern", options:["Torso too short","Inseam too short","Both issues","Just the inseam"] },
  { q:"Preferred fit style?", key:"fit",     options:["Relaxed & Flowing","Tailored & Structured","Fitted & Sleek","Mix of both"] },
];

export interface QuizQuestion {
  q: string;
  key: string;
  options: string[];
}

export const SIZES_TABLE = [
  { label:"XS", height:"173-178 cm", chest:"81-84 cm",  waist:"61-64 cm", inseam:"89 cm" },
  { label:"S",  height:"173-183 cm", chest:"86-89 cm",  waist:"66-69 cm", inseam:"91 cm" },
  { label:"M",  height:"178-185 cm", chest:"91-94 cm",  waist:"71-74 cm", inseam:"93 cm" },
  { label:"L",  height:"180-188 cm", chest:"97-102 cm", waist:"76-81 cm", inseam:"94 cm" },
  { label:"XL", height:"183-191 cm", chest:"104-109 cm", waist:"84-89 cm", inseam:"95 cm" },
  { label:"2X", height:"185-193 cm", chest:"112-117 cm", waist:"91-97 cm", inseam:"97 cm" },
];

export interface SizeTableRow {
  label: string;
  height: string;
  chest: string;
  waist: string;
  inseam: string;
}

export const CATEGORIES   = ["All","Dresses","Trousers","Tops","Outerwear","Workwear","Skirts","Sets","Knitwear","Shorts"];
export const SORT_OPTIONS = ["Featured","Price: Low–High","Price: High–Low","New Arrivals","Sale Items"];

export const IG_POSTS = [
  { id:1, caption:"The Elongé Coat in morning light ✦", likes:1420, tag:"@altitude.official" },
  { id:2, caption:"Wide leg. Full stride. ✦",           likes:982,  tag:"@priya.tall" },
  { id:3, caption:"Studio Blazer — boardroom ready ✦",  likes:2104, tag:"@altitude.official" },
  { id:4, caption:"Silk slip. Rooftop. Golden hour ✦",  likes:1873, tag:"@charlotte.w" },
  { id:5, caption:"Trousers that break right ✦",        likes:3210, tag:"@amara.d" },
  { id:6, caption:"The Capsule Set, worn three ways ✦", likes:1564, tag:"@altitude.official" },
];

export interface IgPost {
  id: number;
  caption: string;
  likes: number;
  tag: string;
}

export const COLLECTIONS = [
  { id:1, name:"Resort '26",   tag:"Limited Edition" },
  { id:2, name:"The Everyday", tag:"Wardrobe Staples" },
  { id:3, name:"Après Studio", tag:"Workwear Reimagined" },
  { id:4, name:"Eveningwear",  tag:"For the long occasion" },
];

export interface Collection {
  id: number;
  name: string;
  tag: string;
}
