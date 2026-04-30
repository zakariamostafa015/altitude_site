import { Product } from '@/data/products';
import { HUE } from '@/lib/utils';

interface ProductVisualProps {
  product: Pick<Product, 'name'>;
  index: number;
}

export default function ProductVisual({ product, index }: ProductVisualProps) {
  return (
    <div style={{position:"absolute",inset:0,background:`linear-gradient(160deg,${HUE[index%HUE.length]} 0%,#0A0808 100%)`,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{width:"45%",height:"70%",background:"linear-gradient(180deg,rgba(201,169,110,.07) 0%,rgba(201,169,110,.02) 100%)",border:"1px solid rgba(201,169,110,.15)",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <span style={{fontFamily:"var(--font-d)",fontSize:"10px",fontStyle:"italic",color:"rgba(201,169,110,.45)",letterSpacing:".1em",textAlign:"center",padding:"8px"}}>{product?.name}</span>
      </div>
    </div>
  );
}
