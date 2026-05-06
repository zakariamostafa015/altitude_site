export const REVIEWS: Record<number, Review[]> = {
  1: [
    { author: "Charlotte W.", height: "5'11\"", heightCm: 180, heightRange: "180-185 cm", sizePurchased: "M", fitRating: "True length", rating: 5, text: "The coat is stunning. Sleeves are the perfect length, finally.", fitNote: "Sleeves reached my wrist with room to move.", date: "Mar 2026" },
    { author: "Priya N.", height: "6'1\"", heightCm: 185, heightRange: "185-190 cm", sizePurchased: "L", fitRating: "True length", rating: 5, text: "Gorgeous quality. The length hits exactly at mid-thigh like intended.", fitNote: "Best coat length I have found at my height.", date: "Feb 2026" },
    { author: "Amara D.", height: "6'0\"", heightCm: 183, heightRange: "180-185 cm", sizePurchased: "M", fitRating: "Relaxed", rating: 4, text: "Beautiful coat, runs slightly relaxed. Size down if you want tailored.", fitNote: "Torso length is generous.", date: "Jan 2026" },
  ],
  2: [
    { author: "Lena K.", height: "5'10\"", heightCm: 178, heightRange: "175-180 cm", sizePurchased: "S", fitRating: "True length", rating: 5, text: "FINALLY a maxi that grazes the floor on me. I cried.", fitNote: "Full maxi length with flats.", date: "Mar 2026" },
    { author: "Sofia M.", height: "6'2\"", heightCm: 188, heightRange: "185-190 cm", sizePurchased: "L", fitRating: "True length", rating: 5, text: "The inseam is perfect. No bunching, no dragging.", fitNote: "Still reads as a maxi at 188 cm.", date: "Feb 2026" },
  ],
  3: [
    { author: "Noor A.", height: "5'11\"", heightCm: 180, heightRange: "180-185 cm", sizePurchased: "M", fitRating: "True length", rating: 5, text: "The trouser actually breaks on my shoe instead of hovering above it.", fitNote: "No ankle gap.", date: "Apr 2026" },
    { author: "Hannah R.", height: "6'0\"", heightCm: 183, heightRange: "180-185 cm", sizePurchased: "L", fitRating: "True length", rating: 5, text: "High rise sits right and the leg is full length.", fitNote: "Great with a low heel.", date: "Mar 2026" },
  ],
  4: [
    { author: "Yasmine O.", height: "5'9\"", heightCm: 175, heightRange: "173-180 cm", sizePurchased: "S", fitRating: "True length", rating: 5, text: "The blazer fits my arms without pulling at the shoulders. Incredible.", fitNote: "Sleeves hit exactly at my wrist.", date: "Mar 2026" },
    { author: "Bea H.", height: "5'11\"", heightCm: 180, heightRange: "180-185 cm", sizePurchased: "M", fitRating: "Slightly short", rating: 4, text: "Great quality, sleeves could be 0.5 inch longer but honestly looks intentional.", fitNote: "Good torso length.", date: "Jan 2026" },
  ],
};

export interface Review {
  author: string;
  height: string;
  heightCm: number;
  heightRange: string;
  sizePurchased: string;
  fitRating: string;
  rating: number;
  text: string;
  fitNote: string;
  date: string;
}
