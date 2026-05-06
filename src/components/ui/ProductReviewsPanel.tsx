'use client';

import { useState } from 'react';
import Stars from '@/components/visuals/Stars';
import { getReviewFitSummary } from '@/lib/utils';

interface ProductReviewsPanelProps {
  reviews: any[];
}

export default function ProductReviewsPanel({ reviews }: ProductReviewsPanelProps) {
  const [heightFilter, setHeightFilter] = useState("All");
  const [sizeFilter, setSizeFilter] = useState("All");
  const [fitFilter, setFitFilter] = useState("All");

  const heightRanges = Array.from(new Set(reviews.map(review => review.heightRange).filter(Boolean)));
  const sizes = Array.from(new Set(reviews.map(review => review.sizePurchased).filter(Boolean)));
  const fits = Array.from(new Set(reviews.map(review => review.fitRating).filter(Boolean)));
  const filtered = reviews.filter(review =>
    (heightFilter === "All" || review.heightRange === heightFilter) &&
    (sizeFilter === "All" || review.sizePurchased === sizeFilter) &&
    (fitFilter === "All" || review.fitRating === fitFilter)
  );

  return (
    <>
      <div className="review-summary" style={{ marginBottom: "22px" }}>{getReviewFitSummary(reviews)}</div>
      <div className="review-filters" style={{ marginBottom: "24px" }}>
        <select value={heightFilter} onChange={event => setHeightFilter(event.target.value)}>
          <option>All</option>
          {heightRanges.map(range => <option key={range}>{range}</option>)}
        </select>
        <select value={sizeFilter} onChange={event => setSizeFilter(event.target.value)}>
          <option>All</option>
          {sizes.map(size => <option key={size}>{size}</option>)}
        </select>
        <select value={fitFilter} onChange={event => setFitFilter(event.target.value)}>
          <option>All</option>
          {fits.map(fit => <option key={fit}>{fit}</option>)}
        </select>
      </div>
      <div className="tm-g">
        {filtered.map(review => (
          <div key={`${review.author}-${review.date}`} className="tm-c">
            <Stars rating={review.rating} size={13} />
            <div className="tm-txt">&ldquo;{review.text}&rdquo;</div>
            <div className="tm-auth">{review.author}</div>
            <div className="tm-ht">{review.height} / Size {review.sizePurchased} / {review.fitRating}</div>
            <div className="review-height" style={{ marginTop: "8px" }}>{review.fitNote}</div>
          </div>
        ))}
      </div>
    </>
  );
}
