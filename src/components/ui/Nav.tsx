interface NavProps {
  scrolled: boolean;
  dark: boolean;
  onToggleDark: () => void;
  onSearchOpen: () => void;
  onQuizOpen: () => void;
  onWishlistOpen: () => void;
  onCartOpen: () => void;
  wishlistCount: number;
  cartCount: number;
  promoBanner: boolean;
}

export default function Nav({ 
  scrolled, 
  dark, 
  onToggleDark, 
  onSearchOpen, 
  onQuizOpen, 
  onWishlistOpen, 
  onCartOpen, 
  wishlistCount, 
  cartCount,
  promoBanner 
}: NavProps) {
  return (
    <nav className={scrolled ? "sc" : ""} style={{top: promoBanner ? 41 : 0}}>
      <a href="#" className="logo">ALTI<span>TUDE</span></a>
      <ul className="nav-links">
        {["Collections","Shop","Lookbook","Size Guide","Editorial"].map(l => (
          <li key={l}><a href={`#${l.toLowerCase().replace(" ","-")}`}>{l}</a></li>
        ))}
      </ul>
      <div className="nav-acts">
        <button className={`toggle${dark ? "" : " light"}`} onClick={onToggleDark} title="Toggle theme"><div className="toggle-k"/></button>
        <button className="ib" onClick={onSearchOpen} title="Search">⌕</button>
        <button className="ib" onClick={onQuizOpen} title="Size Quiz">✦</button>
        <button className="ib" style={{position:"relative"}} onClick={onWishlistOpen}>
          ♡{wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
        </button>
        <button className="ib" style={{position:"relative"}} onClick={onCartOpen}>
          ☷{cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}
