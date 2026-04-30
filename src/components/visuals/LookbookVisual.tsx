import { LookbookItem } from '@/data/constants';

interface LookbookVisualProps {
  look: LookbookItem;
}

export default function LookbookVisual({ look }: LookbookVisualProps) {
  return (
    <div style={{position:"absolute",inset:0,background:`linear-gradient(160deg,${look.palette[0]},${look.palette[2]})`}}>
      <div style={{position:"absolute",inset:0,backgroundImage:`radial-gradient(ellipse at 40% 30%,${look.palette[1]}33 0%,transparent 60%)`}}/>
      <div style={{position:"absolute",bottom:"30%",left:"50%",transform:"translateX(-50%)",width:"35%",height:"50%",background:`linear-gradient(180deg,${look.palette[1]}22,${look.palette[0]})`,border:`1px solid ${look.palette[1]}44`}}/>
    </div>
  );
}
