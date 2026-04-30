export const REVIEWS: Record<number, Review[]> = {
  1: [{ author:"Charlotte W.", height:"5'11\"", rating:5, text:"The coat is stunning. Sleeves are the perfect length — finally!", date:"Mar 2026" },
      { author:"Priya N.",     height:"6'1\"",  rating:5, text:"Gorgeous quality. The length hits exactly at mid-thigh like intended.", date:"Feb 2026" },
      { author:"Amara D.",     height:"6'0\"",  rating:4, text:"Beautiful coat, runs slightly relaxed. Size down if you want tailored.", date:"Jan 2026" }],
  2: [{ author:"Lena K.",      height:"5'10\"", rating:5, text:"FINALLY a maxi that grazes the floor on me. I cried.", date:"Mar 2026" },
      { author:"Sofia M.",     height:"6'2\"",  rating:5, text:"The inseam is perfect. No bunching, no dragging.", date:"Feb 2026" }],
  4: [{ author:"Yasmine O.",   height:"5'9\"", rating:5, text:"The blazer fits my arms without pulling at the shoulders. Incredible.", date:"Mar 2026" },
      { author:"Bea H.",       height:"5'11\"", rating:4, text:"Great quality, sleeves could be 0.5\" longer but honestly looks intentional.", date:"Jan 2026" }],
};

export interface Review {
  author: string;
  height: string;
  rating: number;
  text: string;
  date: string;
}
