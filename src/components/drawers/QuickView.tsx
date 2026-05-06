import { useState } from 'react';
import { Product } from '@/data/products';
import ProductVisual from '@/components/visuals/ProductVisual';
import Stars from '@/components/visuals/Stars';
import { FitProfile, avgRating, getColorsForSize, getFitMessage, getReviewFitSummary, getSelectedColor, getStockStatus, stockLevel } from '@/lib/utils';

interface QuickViewProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  selSize: string | null;
  onSizeSelect: (size: string) => void;
  selColor: string | null;
  onColorSelect: (color: string) => void;
  onAddToCart: (product: Product, size: string | null, color: string | null) => void;
  onToggleWishlist: (product: Product) => void;
  inWishlist: boolean;
  allReviews: (id: number) => any[];
  userReviews: Record<number, any[]>;
  showReviewForm: boolean;
  onToggleReviewForm: () => void;
  reviewDraft: any;
  onReviewDraftChange: (draft: any) => void;
  onSubmitReview: (productId: number) => void;
  hoverStar: number;
  onHoverStar: (star: number) => void;
  fitProfile: FitProfile | null;
  fmt: (price: number) => string;
}

export default function QuickView({
  isOpen,
  onClose,
  product,
  selSize,
  onSizeSelect,
  selColor,
  onColorSelect,
  onAddToCart,
  onToggleWishlist,
  inWishlist,
  allReviews,
  showReviewForm,
  onToggleReviewForm,
  reviewDraft,
  onReviewDraftChange,
  onSubmitReview,
  hoverStar,
  onHoverStar,
  fitProfile,
  fmt,
}: QuickViewProps) {
  const [reviewHeightFilter, setReviewHeightFilter] = useState("All");
  const [reviewSizeFilter, setReviewSizeFilter] = useState("All");
  const [reviewFitFilter, setReviewFitFilter] = useState("All");

  if (!product) return null;

  const selectedColor = getSelectedColor(product, selSize, selColor);
  const colors = getColorsForSize(product, selSize);
  const reviews = allReviews(product.id);
  const filteredReviews = reviews.filter(review =>
    (reviewHeightFilter === "All" || review.heightRange === reviewHeightFilter) &&
    (reviewSizeFilter === "All" || review.sizePurchased === reviewSizeFilter) &&
    (reviewFitFilter === "All" || review.fitRating === reviewFitFilter)
  );
  const heightRanges = Array.from(new Set(reviews.map(review => review.heightRange).filter(Boolean)));
  const sizeOptions = Array.from(new Set(reviews.map(review => review.sizePurchased).filter(Boolean)));
  const fitOptions = Array.from(new Set(reviews.map(review => review.fitRating).filter(Boolean)));

  return (
    <div className={`mo${isOpen ? " open" : ""}`} onClick={onClose}>
      <div className="mb" onClick={event => event.stopPropagation()}>
        <button className="mc" onClick={onClose}>x</button>
        <div className="mv">
          <ProductVisual product={product} index={product.id - 1} color={selectedColor?.value} colorName={selectedColor?.name} />
        </div>

        <div>
          <div className="mi">
            <div className="mi-tag">{product.category}</div>
            <h2 className="mi-name">{product.name}</h2>
            {avgRating(product.id) && (
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Stars rating={parseFloat(avgRating(product.id) || "0")} size={14} />
                <span style={{ fontSize: "12px", color: "var(--text-dim)" }}>{avgRating(product.id)} / {reviews.length} reviews</span>
              </div>
            )}
            <div className="mi-price">
              {product.oldPrice && <span style={{ fontSize: "16px", color: "var(--text-dim)", textDecoration: "line-through", marginRight: "12px" }}>{fmt(product.oldPrice)}</span>}
              {fmt(product.price)}
            </div>
            <p className="mi-desc">{product.fitNote}</p>
            <div className="fit-chip strong">{getFitMessage(product, fitProfile)}</div>
            <div className="fit-tags">
              {product.tallFitTags.map(tag => <span key={tag}>{tag}</span>)}
            </div>

            <div>
              <div className="mi-slbl">Select Size</div>
              <div className="mi-sizes">
                {product.sizes.map(size => {
                  const qty = stockLevel(product, size) ?? 0;
                  return <button key={size} className={`msb${selSize === size ? " sa" : ""}`} disabled={qty === 0} onClick={() => onSizeSelect(size)}>{size}</button>;
                })}
              </div>

              {selSize && colors.length > 0 && (
                <>
                  <div className="mi-slbl" style={{ marginTop: "14px" }}>Select Color</div>
                  <div className="mi-colors">
                    {colors.map(color => (
                      <button
                        key={color.name}
                        className={`color-swatch${selectedColor?.name === color.name ? " act" : ""}`}
                        disabled={color.stock === 0}
                        title={color.name}
                        onClick={() => onColorSelect(color.name)}
                      >
                        <span style={{ background: color.value }} />
                      </button>
                    ))}
                  </div>
                  {selectedColor && <div className="mi-color-name">{selectedColor.name} / {selectedColor.images.length} images</div>}
                </>
              )}

              {selSize && (() => {
                const status = getStockStatus(product, selSize, selectedColor?.name);
                return status ? (
                  <div className="stock-row">
                    <div className={`stock-dot ${status.cls}`} />
                    <span className={`stock-txt ${status.cls}`}>{status.label}</span>
                  </div>
                ) : null;
              })()}
            </div>

            <button
              className="btn-p"
              style={{ justifyContent: "center" }}
              disabled={!selectedColor || selectedColor.stock === 0}
              onClick={() => { onAddToCart(product, selSize, selectedColor?.name || null); onClose(); }}
            >
              Add to Cart - {fmt(product.price)}
            </button>
            <button
              style={{ background: "none", border: "none", cursor: "none", color: "var(--text-dim)", fontSize: "12px", letterSpacing: ".1em" }}
              onClick={() => onToggleWishlist(product)}
            >
              {inWishlist ? "Saved to Wishlist" : "Save to Wishlist"}
            </button>
          </div>

          <div className="reviews-section">
            <div className="reviews-divider" />
            <div className="reviews-header">
              <div>
                <div style={{ fontFamily: "var(--font-d)", fontSize: "20px", fontWeight: 300, marginBottom: "4px" }}>Customer Reviews</div>
                {avgRating(product.id)
                  ? <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span className="reviews-avg">{avgRating(product.id)}</span>
                      <Stars rating={parseFloat(avgRating(product.id) || "0")} size={16} />
                      <span style={{ fontSize: "11px", color: "var(--text-dim)" }}>({reviews.length})</span>
                    </div>
                  : <div style={{ fontSize: "13px", color: "var(--text-dim)", fontStyle: "italic", fontFamily: "var(--font-d)" }}>No reviews yet</div>
                }
                <div className="review-summary">{getReviewFitSummary(reviews)}</div>
              </div>
              <button className="btn-g" style={{ padding: "10px 20px", fontSize: "10px" }} onClick={onToggleReviewForm}>
                {showReviewForm ? "Cancel" : "Write a Review"}
              </button>
            </div>

            {showReviewForm && (
              <div className="write-review-form">
                <div>
                  <div className="wrf-label">Your Rating</div>
                  <Stars
                    rating={reviewDraft.rating}
                    size={22}
                    interactive
                    hoverStar={hoverStar}
                    onRate={rating => onReviewDraftChange({ ...reviewDraft, rating })}
                    onHover={onHoverStar}
                  />
                </div>
                <div>
                  <div className="wrf-label">Your Name</div>
                  <input className="wrf-input" placeholder="Your name" value={reviewDraft.author} onChange={event => onReviewDraftChange({ ...reviewDraft, author: event.target.value })} />
                </div>
                <div>
                  <div className="wrf-label">Your Height</div>
                  <input className="wrf-input" placeholder="e.g., 180 cm" value={reviewDraft.height} onChange={event => onReviewDraftChange({ ...reviewDraft, height: event.target.value })} />
                </div>
                <div>
                  <div className="wrf-label">Size Purchased</div>
                  <input className="wrf-input" placeholder="e.g., M" value={reviewDraft.sizePurchased || ""} onChange={event => onReviewDraftChange({ ...reviewDraft, sizePurchased: event.target.value })} />
                </div>
                <div>
                  <div className="wrf-label">Review</div>
                  <textarea className="wrf-input" rows={3} style={{ width: "100%" }} placeholder="How did it fit? Any notes on length, inseam, proportions?" value={reviewDraft.text} onChange={event => onReviewDraftChange({ ...reviewDraft, text: event.target.value })} />
                </div>
                <button className="btn-p" style={{ alignSelf: "flex-start", padding: "12px 28px", fontSize: "10px" }} onClick={() => onSubmitReview(product.id)}>
                  Submit Review
                </button>
              </div>
            )}

            {reviews.length > 0 && (
              <div className="review-filters">
                <select value={reviewHeightFilter} onChange={event => setReviewHeightFilter(event.target.value)}>
                  <option>All</option>
                  {heightRanges.map(range => <option key={range}>{range}</option>)}
                </select>
                <select value={reviewSizeFilter} onChange={event => setReviewSizeFilter(event.target.value)}>
                  <option>All</option>
                  {sizeOptions.map(size => <option key={size}>{size}</option>)}
                </select>
                <select value={reviewFitFilter} onChange={event => setReviewFitFilter(event.target.value)}>
                  <option>All</option>
                  {fitOptions.map(fit => <option key={fit}>{fit}</option>)}
                </select>
              </div>
            )}

            {filteredReviews.map((review, index) => (
              <div key={`${review.author}-${index}`} className="review-card">
                <div className="review-top">
                  <span className="review-author">{review.author}</span>
                  <span className="review-date">{review.date}</span>
                </div>
                <div className="review-height">{review.height}</div>
                {review.sizePurchased && <div className="review-height">Size {review.sizePurchased} / {review.fitRating}</div>}
                <Stars rating={review.rating} size={11} />
                <div className="review-text" style={{ marginTop: "8px" }}>&ldquo;{review.text}&rdquo;</div>
                {review.fitNote && <div className="review-height" style={{ marginTop: "8px" }}>{review.fitNote}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
