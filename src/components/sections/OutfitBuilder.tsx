import { Product, PRODUCTS } from '@/data/products';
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
  const tabSlot: Record<string, keyof typeof outfit> = {
    Tops: "top",
    Bottoms: "bottom",
    Layers: "layer",
    Dresses: "bottom",
  };
  const activeSlot = tabSlot[outfitTab] || "top";
  const activeProducts = OUTFIT_PIECES[outfitTab as keyof typeof OUTFIT_PIECES]
    .map(pid => PRODUCTS.find(product => product.id === pid))
    .filter((product): product is Product => Boolean(product));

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
            {activeProducts.map((product, index) => {
              const selected = outfit[activeSlot]?.id === product.id;
              const previewColor = product.variants[product.sizes[0]]?.[0];

              return (
                <button
                  key={product.id}
                  className={`ob-pc${selected ? " selected" : ""}`}
                  onClick={() => onAddToOutfit(product, outfitTab)}
                >
                  <div className="ob-pv">
                    <ProductVisual
                      product={product}
                      index={product.id - 1}
                      color={previewColor?.value}
                      colorName={previewColor?.name}
                    />
                    {product.badge && <span className="ob-badge">{product.badge}</span>}
                  </div>
                  <div className="ob-pmeta">
                    <div>
                      <div className="ob-pname">{product.name}</div>
                      <div className="ob-pcat">{product.category}</div>
                    </div>
                    <div className="ob-pprice">{fmt(product.price)}</div>
                  </div>
                  <div className="ob-pfoot">
                    <span>{selected ? "Selected" : `Choose ${index + 1}`}</span>
                    <span>{product.sizes.slice(0, 3).join(" / ")}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
