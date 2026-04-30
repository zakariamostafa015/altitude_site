import { Product } from '@/data/products';
import { HUE } from '@/lib/utils';

interface ProductVisualProps {
  product: Pick<Product, 'name'>;
  index: number;
  color?: string | null;
  colorName?: string | null;
}

export default function ProductVisual({ product, index, color, colorName }: ProductVisualProps) {
  const base = color || HUE[index%HUE.length];

  return (
    <div style={{position:"absolute",inset:0,background:`linear-gradient(160deg,${base} 0%,#0A0808 100%)`,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{width:"45%",height:"70%",background:`linear-gradient(180deg,${base}33 0%,rgba(201,169,110,.02) 100%)`,border:"1px solid rgba(201,169,110,.15)",display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
        <span style={{fontFamily:"var(--font-d)",fontSize:"10px",fontStyle:"italic",color:"rgba(201,169,110,.45)",letterSpacing:".1em",textAlign:"center",padding:"8px"}}>{product?.name}</span>
        {colorName && <span style={{position:"absolute",bottom:"18px",fontSize:"8px",letterSpacing:".18em",textTransform:"uppercase",color:"rgba(201,169,110,.45)"}}>{colorName}</span>}
      </div>
    </div>
  );
}
