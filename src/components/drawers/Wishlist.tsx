import { Product } from '@/data/products';
import ProductVisual from '@/components/visuals/ProductVisual';

interface WishlistProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  fmt: (price: number) => string;
}

export default function Wishlist({
  isOpen,
  onClose,
  wishlist,
  onToggleWishlist,
  onAddToCart,
  fmt
}: WishlistProps) {
  return (
    <>
      <div className={`ov${isOpen ? " open" : ""}`} onClick={onClose}/>
      <div className={`dr${isOpen ? " open" : ""}`}>
        <div className="dr-h">
          <h2 className="dr-ttl">Saved Pieces</h2>
          <button className="dr-cl" onClick={onClose}>✕</button>
        </div>
        {wishlist.length === 0
          ? <div className="dr-empty">Nothing saved yet</div>
          : wishlist.map((item, i) => (
            <div key={item.id} className="dr-item">
              <div className="dr-img"><ProductVisual product={item} index={i}/></div>
              <div style={{flex:1}}>
                <div className="dr-iname">{item.name}</div>
                <div className="dr-iprice">{fmt(item.price)}</div>
                <button style={{marginTop:"10px",background:"none",border:"1px solid var(--border)",color:"var(--text-dim)",fontSize:"10px",letterSpacing:".12em",textTransform:"uppercase",padding:"7px 14px",cursor:"none",fontFamily:"var(--font-b)",transition:"all .25s"}}
                  onMouseOver={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.color = "var(--gold)"; }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-dim)"; }}
                  onClick={() => { onAddToCart(item); onClose(); }}>Move to Cart</button>
              </div>
              <button className="dr-cl" onClick={() => onToggleWishlist(item)}>✕</button>
            </div>
          ))
        }
      </div>
    </>
  );
}
