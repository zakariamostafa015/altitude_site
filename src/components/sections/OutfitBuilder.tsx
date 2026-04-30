import { Product } from '@/data/products';
import ProductVisual from '@/components/visuals/ProductVisual';
import { OUTFIT_PIECES } from '@/data/constants';

interface OutfitBuilderProps {
  outfit: { top: Product | null; bottom: Product | null; layer: Product | null };
  outfitTab: string;
  onSetOutfitTab: (tab: string) => void;
  onAddToOutfit: (product: Product, tab: string) => void;
  onRemoveFromOutfit: (slot: string) => void;
  onAddAllToCart: () => void;
  fmt: (price: number) => string;
}

export default function OutfitBuilder({
  outfit,
  outfitTab,
  onSetOutfitTab,
  onAddToOutfit,
  onRemoveFromOutfit,
  onAddAllToCart,
  fmt
}: OutfitBuilderProps) {
  const outfitTotal = Object.values(outfit).filter(Boolean).reduce((s, p) => s + (p?.price || 0), 0);

  return (
    <section className="sec" id="outfit-builder" style={{background:"var(--black)"}}>
      <div className="sec-head au">
        <div className="sec-lbl">Style Studio</div>
        <h2 className="sec-ttl">Build your <em>look</em></h2>
      </div>
      <div className="ob-g">
        <div>
          <div className="ob-slots">
            {[{k:"top",l:"Top / Blouse",n:"1"},{k:"bottom",l:"Bottom / Dress",n:"2"},{k:"layer",l:"Layer / Outerwear",n:"3"}].map(slot => (
              <div key={slot.k} className={`ob-slot${outfit[slot.k as keyof typeof outfit] ? " filled" : ""}`}>
                <div className="ob-num">{slot.n}</div>
                <div style={{flex:1}}>
                  <div className="ob-slbl">{slot.l}</div>
                  {outfit[slot.k as keyof typeof outfit]
                    ? <div className="ob-sitem">{outfit[slot.k as keyof typeof outfit]?.name}</div>
                    : <div className="ob-sempty">Select a piece →</div>
                  }
                </div>
                {outfit[slot.k as keyof typeof outfit] && <button className="ob-rm" onClick={() => onRemoveFromOutfit(slot.k)}>✕</button>}
              </div>
            ))}
          </div>
          {outfitTotal > 0 && (
            <div className="ob-tot">
              <div>
                <div className="ob-tlbl">Outfit Total</div>
                <div style={{fontSize:"11px",color:"var(--text-dim)",marginTop:"4px"}}>{Object.values(outfit).filter(Boolean).length} pieces</div>
              </div>
              <div>
                <div className="ob-tp">{fmt(outfitTotal)}</div>
                <button className="btn-p" style={{marginTop:"12px",padding:"12px 24px",fontSize:"10px"}} onClick={onAddAllToCart}>
                  Add All to Cart
                </button>
              </div>
            </div>
          )}
        </div>
        <div>
          <div className="ob-tabs">
            {Object.keys(OUTFIT_PIECES).map(tab => (
              <button key={tab} className={`ob-tab${outfitTab === tab ? " act" : ""}`} onClick={() => onSetOutfitTab(tab)}>{tab}</button>
            ))}
          </div>
          <div className="ob-pg">
            {OUTFIT_PIECES[outfitTab as keyof typeof OUTFIT_PIECES].map((pid) => {
              const product = (OUTFIT_PIECES.Tops as any[]).find((p: any) => p === pid) || 
                             (OUTFIT_PIECES.Bottoms as any[]).find((p: any) => p === pid) ||
                             (OUTFIT_PIECES.Layers as any[]).find((p: any) => p === pid) ||
                             (OUTFIT_PIECES.Dresses as any[]).find((p: any) => p === pid);
              // This is a simplified version - in real app you'd fetch the actual product
              return null;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
