import { Product } from '@/data/products';
import ProductVisual from '@/components/visuals/ProductVisual';
import Stars from '@/components/visuals/Stars';
import { avgRating } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index: number;
  inWishlist: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  allReviews: (id: number) => any[];
}

export default function ProductCard({ 
  product, 
  index, 
  inWishlist, 
  onToggleWishlist, 
  onAddToCart, 
  onQuickView,
  allReviews 
}: ProductCardProps) {
  const rating = avgRating(product.id);

  return (
    <div className={`pc au d${(index % 4) + 1}`}>
      <div className="piw">
        <div className="pi"><ProductVisual product={product} index={product.id - 1}/></div>
        {product.badge && <span className="pbadge">{product.badge}</span>}
        <button className={`bwl${inWishlist ? " wact" : ""}`} onClick={() => onToggleWishlist(product)}>
          {inWishlist ? "♥" : "♡"}
        </button>
        <div className="pacts">
          <button className="bac" onClick={() => onAddToCart(product)}>Add to Cart</button>
          <button className="bqv" onClick={() => onQuickView(product)}>⤢</button>
        </div>
      </div>
      <div className="pname">{product.name}</div>
      <div className="pmeta">
        <div>
          {product.oldPrice && <span className="pold">{product.oldPrice}</span>}
          <span className="pprice">{product.price}</span>
        </div>
        <div style={{display:"flex",gap:"5px"}}>
          {product.sizes.slice(0,3).map(s => <span key={s} style={{fontSize:"9px",color:"var(--text-dim)"}}>{s}</span>)}
          {product.sizes.length > 3 && <span style={{fontSize:"9px",color:"var(--text-dim)"}}>+{product.sizes.length - 3}</span>}
        </div>
      </div>
      {(() => {
        const totalStock = Object.values(product.stock || {}).reduce((s, v) => s + v, 0);
        const lowSizes = Object.entries(product.stock || {}).filter(([, v]) => v > 0 && v <= 3).map(([k]) => k);
        const outSizes = Object.entries(product.stock || {}).filter(([, v]) => v === 0).map(([k]) => k);
        if (lowSizes.length > 0) return (
          <div className="stock-row">
            <div className="stock-dot low"/>
            <span className="stock-txt low">Low stock in {lowSizes.join(", ")}</span>
          </div>
        );
        if (outSizes.length > 0 && totalStock > 0) return (
          <div className="stock-row">
            <div className="stock-dot out"/>
            <span className="stock-txt out">{outSizes.join(", ")} sold out</span>
          </div>
        );
        return null;
      })()}
      {rating && (
        <div style={{display:"flex",alignItems:"center",gap:"6px",marginTop:"4px"}}>
          <Stars rating={parseFloat(rating)} size={10}/>
          <span style={{fontSize:"10px",color:"var(--text-dim)"}}>{rating} ({allReviews(product.id).length})</span>
        </div>
      )}
    </div>
  );
}
