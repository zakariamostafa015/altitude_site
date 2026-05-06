import Link from 'next/link';
import { Collection } from '@/data/constants';
import CollectionVisual from '@/components/visuals/CollectionVisual';

interface CollectionsProps {
  collections: Collection[];
}

export default function Collections({ collections }: CollectionsProps) {
  return (
    <section className="sec" id="collections">
      <div className="sec-head au">
        <div className="sec-lbl">Curated Collections</div>
        <h2 className="sec-ttl">Pieces that <em>fit</em><br/>your full story</h2>
      </div>
      <div className="cg">
        {collections.map((col, i) => (
          <Link key={col.id} href={`/collections/${col.slug}`} className={`cc${i === 0 ? " tall" : ""}`} style={{display:"block",color:"inherit",textDecoration:"none"}}>
            <div className="cci" style={i === 0 ? {position:"relative",height:"100%",paddingBottom:0} : undefined}>
              <div className="cbg"><CollectionVisual idx={i}/></div>
              <div className="cov"/>
              <div className="cinf">
                <div className="ctag">{col.tag}</div>
                <div className="cname">{col.name}</div>
                <span className="clink">Explore</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
