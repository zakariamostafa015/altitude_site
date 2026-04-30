interface HeroProps {
  promoBanner: boolean;
  onQuizOpen: () => void;
}

export default function Hero({ promoBanner, onQuizOpen }: HeroProps) {
  return (
    <section className="hero" style={{marginTop: promoBanner ? 41 : 0}}>
      <div className="hero-bg"/><div className="hero-grid"/>
      <div className="hero-c">
        <div className="hero-eye ai">Spring / Summer 2026</div>
        <h1 className="hero-h1 au d1">Dressed<br/>for your<em>elevation.</em></h1>
        <p className="hero-sub au d2">Fashion engineered for women 5&apos;8&quot; and above. Every hem, every inseam â€” designed with your proportions as the standard, not the exception.</p>
        <div className="hero-ctas au d3">
          <a href="#shop" className="btn-p">Shop the Collection</a>
          <button className="btn-g" onClick={onQuizOpen}>Find My Size âœ¦</button>
        </div>
      </div>
      <div className="hero-stats ai d4">
        {[['38"',"Max Inseam"],["5'8+","Designed For"],["6","Tall Sizes"]].map(([n,l]) => (
          <div key={l} style={{textAlign:"right"}}>
            <div className="stat-n">{n}</div>
            <div className="stat-l">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
