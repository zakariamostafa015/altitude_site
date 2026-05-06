import Link from 'next/link';
import { LookbookItem } from '@/data/constants';
import { PRODUCTS } from '@/data/products';
import LookbookVisual from '@/components/visuals/LookbookVisual';

interface LookbookProps {
  lookbook: LookbookItem[];
}

export default function Lookbook({ lookbook }: LookbookProps) {
  return (
    <section className="sec" id="lookbook" style={{background:"var(--charcoal)"}}>
      <div className="sec-head au">
        <div className="sec-lbl">Look Book</div>
        <h2 className="sec-ttl">Styled for your<br/><em>proportion</em></h2>
      </div>
      <div className="lb-g">
        {lookbook.map((look, i) => (
          <Link key={look.id} href={`/lookbook/${look.slug}`} className={`lb-c au d${(i % 3) + 1}`} style={{display:"block",color:"inherit",textDecoration:"none"}}>
            <div className="lb-bg"><LookbookVisual look={look}/></div>
            <div className="lb-ov"/>
            <div className="lb-inf">
              <div className="lb-mood">{look.mood}</div>
              <div className="lb-ttl">{look.title}</div>
              <div className="lb-pills">
                {look.products.map(pid => {
                  const p = PRODUCTS.find(x => x.id === pid);
                  return p ? <span key={pid} className="lb-pill">{p.category}</span> : null;
                })}
              </div>
              <div className="lb-pal">
                {look.palette.map((c, pi) => <div key={pi} className="pal-d" style={{background:c,border:"1px solid rgba(255,255,255,.1)"}}/>)}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
