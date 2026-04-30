interface CollectionVisualProps {
  idx: number;
}

export default function CollectionVisual({ idx }: CollectionVisualProps) {
  return (
    <div style={{position:"absolute",inset:0,background:["linear-gradient(135deg,#1a1208,#0A0806)","linear-gradient(160deg,#120A18,#080608)","linear-gradient(120deg,#0A1208,#080A06)","linear-gradient(150deg,#181008,#0A0806)"][idx%4]}}>
      <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(ellipse at 50% 30%,rgba(201,169,110,.09) 0%,transparent 60%)"}}/>
    </div>
  );
}
