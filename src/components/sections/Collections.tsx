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
          <div key={col.id} className={`cc${i === 0 ? " tall" : ""}`}>
            <div className="cci" style={i === 0 ? {position:"relative",height:"100%",paddingBottom:0} : undefined}>
              <div className="cbg"><CollectionVisual idx={i}/></div>
              <div className="cov"/>
              <div className="cinf">
                <div className="ctag">{col.tag}</div>
                <div className="cname">{col.name}</div>
                <a href="#shop" className="clink">Explore</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
