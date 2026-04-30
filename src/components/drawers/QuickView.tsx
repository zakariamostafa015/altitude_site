import { Product } from '@/data/products';
import ProductVisual from '@/components/visuals/ProductVisual';
import Stars from '@/components/visuals/Stars';
import { avgRating, getColorsForSize, getSelectedColor, getStockStatus, stockLevel } from '@/lib/utils';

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
  reviewDraft: { rating: number; text: string; author: string; height: string };
  onReviewDraftChange: (draft: any) => void;
  onSubmitReview: (productId: number) => void;
  hoverStar: number;
  onHoverStar: (star: number) => void;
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
  userReviews,
  showReviewForm,
  onToggleReviewForm,
  reviewDraft,
  onReviewDraftChange,
  onSubmitReview,
  hoverStar,
  onHoverStar,
  fmt
}: QuickViewProps) {
  if (!product) return null;
  const selectedColor = getSelectedColor(product, selSize, selColor);
  const colors = getColorsForSize(product, selSize);

  return (
    <div className={`mo${isOpen ? " open" : ""}`} onClick={onClose}>
      <div className="mb" onClick={e => e.stopPropagation()}>
        <button className="mc" onClick={onClose}>✕</button>
        <div className="mv"><ProductVisual product={product} index={product.id - 1} color={selectedColor?.value} colorName={selectedColor?.name}/></div>
        <div>
          <div className="mi">
            <div className="mi-tag">{product.category}</div>
            <h2 className="mi-name">{product.name}</h2>
            {avgRating(product.id) && (
              <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                <Stars rating={parseFloat(avgRating(product.id) || "0")} size={14}/>
                <span style={{fontSize:"12px",color:"var(--text-dim)"}}>{avgRating(product.id)} · {allReviews(product.id).length} reviews</span>
              </div>
            )}
            <div className="mi-price">
              {product.oldPrice && <span style={{fontSize:"16px",color:"var(--text-dim)",textDecoration:"line-through",marginRight:"12px"}}>{fmt(product.oldPrice)}</span>}
              {fmt(product.price)}
            </div>
            <p className="mi-desc">Designed with the tall woman first. Extended inseam, longer torso, higher rise — cut to move with your proportions.</p>
            <div>
              <div className="mi-slbl">Select Size</div>
              <div className="mi-sizes">
                {product.sizes.map(s => {
                  const qty = stockLevel(product, s) ?? 0;
                  return <button key={s} className={`msb${selSize === s ? " sa" : ""}`} disabled={qty === 0} onClick={() => onSizeSelect(s)}>{s}</button>;
                })}
              </div>
              {selSize && colors.length > 0 && (
                <>
                  <div className="mi-slbl" style={{marginTop:"14px"}}>Select Color</div>
                  <div className="mi-colors">
                    {colors.map(color => (
                      <button
                        key={color.name}
                        className={`color-swatch${selectedColor?.name === color.name ? " act" : ""}`}
                        disabled={color.stock === 0}
                        title={color.name}
                        onClick={() => onColorSelect(color.name)}
                      >
                        <span style={{background:color.value}}/>
                      </button>
                    ))}
                  </div>
                  {selectedColor && <div className="mi-color-name">{selectedColor.name} · {selectedColor.images.length} images</div>}
                </>
              )}
              {selSize && (() => {
                const st = getStockStatus(product, selSize, selectedColor?.name);
                return st ? (
                  <div className="stock-row">
                    <div className={`stock-dot ${st.cls}`}/>
                    <span className={`stock-txt ${st.cls}`}>{st.label}</span>
                  </div>
                ) : null;
              })()}
            </div>
            <button className="btn-p" style={{justifyContent:"center"}}
              disabled={!selectedColor || selectedColor.stock === 0}
              onClick={() => { onAddToCart(product, selSize, selectedColor?.name || null); onClose(); }}>
              Add to Cart — {fmt(product.price)}
            </button>
            <button style={{background:"none",border:"none",cursor:"none",color:"var(--text-dim)",fontSize:"12px",letterSpacing:".1em"}}
              onClick={() => onToggleWishlist(product)}>
              {inWishlist ? "♥ Saved to Wishlist" : "♡ Save to Wishlist"}
            </button>
          </div>

          <div className="reviews-section">
            <div className="reviews-divider"/>
            <div className="reviews-header">
              <div>
                <div style={{fontFamily:"var(--font-d)",fontSize:"20px",fontWeight:300,marginBottom:"4px"}}>Customer Reviews</div>
                {avgRating(product.id)
                  ? <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                      <span className="reviews-avg">{avgRating(product.id)}</span>
                      <Stars rating={parseFloat(avgRating(product.id) || "0")} size={16}/>
                      <span style={{fontSize:"11px",color:"var(--text-dim)"}}>({allReviews(product.id).length})</span>
                    </div>
                  : <div style={{fontSize:"13px",color:"var(--text-dim)",fontStyle:"italic",fontFamily:"var(--font-d)"}}>No reviews yet — be the first</div>
                }
              </div>
              <button className="btn-g" style={{padding:"10px 20px",fontSize:"10px"}} onClick={onToggleReviewForm}>
                {showReviewForm ? "Cancel" : "Write a Review"}
              </button>
            </div>

            {showReviewForm && (
              <div className="write-review-form">
                <div>
                  <div className="wrf-label">Your Rating</div>
                  <Stars rating={reviewDraft.rating} size={22} interactive hoverStar={hoverStar}
                    onRate={r => onReviewDraftChange({...reviewDraft, rating: r})}
                    onHover={onHoverStar}/>
                </div>
                <div>
                  <div className="wrf-label">Your Name</div>
                  <input className="wrf-input" placeholder="Your name" value={reviewDraft.author} onChange={e => onReviewDraftChange({...reviewDraft, author: e.target.value})}/>
                </div>
                <div>
                  <div className="wrf-label">Your Height</div>
                  <input className="wrf-input" placeholder="e.g., 5'11&quot;" value={reviewDraft.height} onChange={e => onReviewDraftChange({...reviewDraft, height: e.target.value})}/>
                </div>
                <div>
                  <div className="wrf-label">Review</div>
                  <textarea className="wrf-input" rows={3} style={{width:"100%"}} placeholder="How did it fit? Any notes on length, inseam, proportions?" value={reviewDraft.text} onChange={e => onReviewDraftChange({...reviewDraft, text: e.target.value})}/>
                </div>
                <button className="btn-p" style={{alignSelf:"flex-start",padding:"12px 28px",fontSize:"10px"}} onClick={() => onSubmitReview(product.id)}>
                  Submit Review
                </button>
              </div>
            )}

            {allReviews(product.id).map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-top">
                  <span className="review-author">{r.author}</span>
                  <span className="review-date">{r.date}</span>
                </div>
                <div className="review-height">{r.height}</div>
                <Stars rating={r.rating} size={11}/>
                <div className="review-text" style={{marginTop:"8px"}}>&ldquo;{r.text}&rdquo;</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
