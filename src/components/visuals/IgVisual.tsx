import { IgPost } from '@/data/constants';

interface IgVisualProps {
  post: IgPost;
}

export default function IgVisual({ post }: IgVisualProps) {
  const pals = [["#1a1208","#2a1f10"],["#120a18","#200a28"],["#081018","#102030"],["#0a1408","#182510"],["#180808","#280d0d"],["#141018","#201828"]];
  const [a, b] = pals[post.id % 6];
  return (
    <div style={{position:"absolute",inset:0,background:`linear-gradient(135deg,${a},${b})`,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{width:"50%",height:"60%",border:"1px solid rgba(201,169,110,.2)",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <span style={{fontFamily:"var(--font-d)",fontStyle:"italic",fontSize:"18px",color:"rgba(201,169,110,.3)"}}>✦</span>
      </div>
    </div>
  );
}
