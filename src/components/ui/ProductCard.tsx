import Link from 'next/link';
import { Product } from '@/data/products';
import ProductVisual from '@/components/visuals/ProductVisual';
import Stars from '@/components/visuals/Stars';
import { avgRating, getDefaultColor, stockLevel } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index: number;
  inWishlist: boolean;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  allReviews: (id: number) => any[];
  fitMessage?: string;
}

export default function ProductCard({ 
  product, 
  index, 
  inWishlist, 
  onToggleWishlist, 
  onAddToCart, 
  onQuickView,
  allReviews,
  fitMessage,
}: ProductCardProps) {
  const rating = avgRating(product.id);
  const previewSize = product.sizes[0] || null;
  const previewColor = getDefaultColor(product, previewSize);

  return (
    <div className={`pc au d${(index % 4) + 1}`}>
      <div className="piw">
        <Link href={`/products/${product.slug}`} className="pi" aria-label={`View ${product.name}`}>
          <ProductVisual product={product} index={product.id - 1} color={previewColor?.value} colorName={previewColor?.name}/>
        </Link>
        {product.badge && <span className="pbadge">{product.badge}</span>}
        <button className={`bwl${inWishlist ? " wact" : ""}`} onClick={() => onToggleWishlist(product)}>
          {inWishlist ? "♥" : "♡"}
        </button>
        <div className="pacts">
          <button className="bac" onClick={() => onQuickView(product)}>Choose Size & Color</button>
          <button className="bqv" onClick={() => onQuickView(product)}>⤢</button>
        </div>
      </div>
      <Link href={`/products/${product.slug}`} className="pname" style={{display:"block",textDecoration:"none",color:"inherit"}}>{product.name}</Link>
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
        const sizeStock = product.sizes.map(size => ({ size, stock: stockLevel(product, size) ?? 0 }));
        const totalStock = sizeStock.reduce((sum, item) => sum + item.stock, 0);
        const lowSizes = sizeStock.filter(item => item.stock > 0 && item.stock <= 3).map(item => item.size);
        const outSizes = sizeStock.filter(item => item.stock === 0).map(item => item.size);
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
      <div className="fit-chip">{fitMessage || product.tallFitTags[0]}</div>
    </div>
  );
}
