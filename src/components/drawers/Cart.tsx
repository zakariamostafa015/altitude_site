import ProductVisual from '@/components/visuals/ProductVisual';
import Link from 'next/link';

interface CartItem {
  _k: string;
  id: number;
  name: string;
  price: number;
  size: string;
  color: string;
  colorValue?: string;
  images?: string[];
  qty: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  cartTotal: number;
  cartSubtotal: number;
  discountAmt: number;
  appliedPromo: { code: string; pct: number } | null;
  promoCode: string;
  onPromoCodeChange: (code: string) => void;
  onApplyPromo: () => void;
  fmt: (price: number) => string;
}

export default function Cart({
  isOpen,
  onClose,
  cartItems,
  cartTotal,
  discountAmt,
  appliedPromo,
  promoCode,
  onPromoCodeChange,
  onApplyPromo,
  fmt
}: CartProps) {
  return (
    <>
      <div className={`ov${isOpen ? " open" : ""}`} onClick={onClose}/>
      <div className={`dr${isOpen ? " open" : ""}`}>
        <div className="dr-h">
          <h2 className="dr-ttl">Your Wardrobe</h2>
          <button className="dr-cl" onClick={onClose}>x</button>
        </div>
        {cartItems.length === 0
          ? <div className="dr-empty">Your cart is beautifully empty</div>
          : <>
            {cartItems.map((item, i) => (
              <div key={item._k} className="dr-item">
                <div className="dr-img"><ProductVisual product={item} index={i} color={item.colorValue} colorName={item.color}/></div>
                <div>
                  <div className="dr-iname">{item.name}</div>
                  <div className="dr-imeta">Size {item.size} / {item.color} / Qty {item.qty}</div>
                  {item.images && <div className="dr-imeta">{item.images.length} color images</div>}
                  <div className="dr-iprice">{fmt(item.price * item.qty)}</div>
                </div>
              </div>
            ))}
            {!appliedPromo && (
              <div style={{display:"flex",gap:"0",border:"1px solid var(--border)",marginTop:"20px"}}>
                <input style={{flex:1,background:"transparent",border:"none",outline:"none",padding:"10px 14px",fontFamily:"var(--font-b)",fontSize:"12px",color:"var(--ivory)"}} placeholder="Promo code"
                  value={promoCode} onChange={e => onPromoCodeChange(e.target.value)} onKeyDown={e => e.key === "Enter" && onApplyPromo()}/>
                <button className="promo-btn" onClick={onApplyPromo}>Apply</button>
              </div>
            )}
            {appliedPromo && (
              <div className="cart-discount">
                <span>Promo: {appliedPromo.code} ({appliedPromo.pct}% off)</span>
                <span>-{fmt(discountAmt)}</span>
              </div>
            )}
            <div className="cart-tot">
              <span>Total</span>
              <span>{fmt(cartTotal)}</span>
            </div>
            <Link href="/checkout" className="btn-p" style={{width:"100%",justifyContent:"center"}} onClick={onClose}>Checkout</Link>
          </>
        }
      </div>
    </>
  );
}
