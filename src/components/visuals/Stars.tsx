'use client';

interface StarsProps {
  rating: number;
  size?: number;
  interactive?: boolean;
  onRate?: (rating: number) => void;
  hovered?: number;
  hoverStar?: number;
  onHover?: (rating: number) => void;
}

export default function Stars({ rating, size = 12, interactive = false, onRate, hovered = 0, hoverStar, onHover }: StarsProps) {
  const currentHover = hoverStar !== undefined ? hoverStar : hovered;
  return (
    <span style={{display:"inline-flex",gap:"2px"}}>
      {[1,2,3,4,5].map(i => (
        <span key={i}
          style={{fontSize:size,color: i <= (interactive ? (currentHover || rating) : rating) ? "var(--gold)" : "var(--smoke)",cursor:interactive ? "none" : "default",transition:"color .15s"}}
          onClick={() => interactive && onRate && onRate(i)}
          onMouseEnter={() => interactive && onHover && onHover(i)}
          onMouseLeave={() => interactive && onHover && onHover(0)}>★</span>
      ))}
    </span>
  );
}
