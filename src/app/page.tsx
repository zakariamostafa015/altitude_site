'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Product, PRODUCTS } from '@/data/products';
import { REVIEWS } from '@/data/reviews';
import { PROMO_CODES, CURRENCIES, LOOKBOOK, SIZE_QUIZ, SIZES_TABLE, CATEGORIES, SORT_OPTIONS, IG_POSTS, COLLECTIONS, OUTFIT_PIECES } from '@/data/constants';
import { FitProfile, avgRating, emptyFitProfile, getDefaultColor, getDefaultSize, getFitMessage, getReviewFitSummary, getSelectedColor } from '@/lib/utils';
import ProductVisual from '@/components/visuals/ProductVisual';
import CollectionVisual from '@/components/visuals/CollectionVisual';
import LookbookVisual from '@/components/visuals/LookbookVisual';
import IgVisual from '@/components/visuals/IgVisual';
import Stars from '@/components/visuals/Stars';
import Nav from '@/components/ui/Nav';
import Hero from '@/components/ui/Hero';
import ProductCard from '@/components/ui/ProductCard';
import MyFitPanel from '@/components/ui/MyFitPanel';
import Cart from '@/components/drawers/Cart';
import Wishlist from '@/components/drawers/Wishlist';
import QuickView from '@/components/drawers/QuickView';
import Collections from '@/components/sections/Collections';
import Lookbook from '@/components/sections/Lookbook';
import OutfitBuilder from '@/components/sections/OutfitBuilder';

export default function Home() {
  // Core
  const [loaded, setLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const [showTop, setShowTop] = useState(false);

  // Shop
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort] = useState("Featured");

  // Overlays
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickView, setQuickView] = useState<any>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [fitOpen, setFitOpen] = useState(false);

  // Data
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<any[]>([]);
  const [selSize, setSelSize] = useState<string | null>(null);
  const [selColor, setSelColor] = useState<string | null>(null);
  const [toasts, setToasts] = useState<any[]>([]);
  const [userReviews, setUserReviews] = useState<Record<number, any[]>>({});
  const [storageReady, setStorageReady] = useState(false);
  const [fitProfile, setFitProfile] = useState<FitProfile | null>(null);
  const [fitDraft, setFitDraft] = useState<FitProfile>(emptyFitProfile);

  // New features state
  const [promoBanner, setPromoBanner] = useState(true);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; pct: number } | null>(null);
  const [currency, setCurrency] = useState(CURRENCIES[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [stickyProduct, setStickyProduct] = useState<any>(null);
  const [stickySel, setStickySel] = useState<string | null>(null);
  const [stickyColor, setStickyColor] = useState<string | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewDraft, setReviewDraft] = useState({ rating: 0, text: "", author: "", height: "", sizePurchased: "", fitRating: "True length" });
  const [hoverStar, setHoverStar] = useState(0);

  // Quiz
  const [quizStep, setQuizStep] = useState(0);
  const [quizAns, setQuizAns] = useState<Record<string, string>>({});
  const [quizRes, setQuizRes] = useState<string | null>(null);

  // Outfit
  const [outfitTab, setOutfitTab] = useState("Tops");
  const [outfit, setOutfit] = useState({ top: null, bottom: null, layer: null });

  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const shopRef = useRef<HTMLDivElement>(null);

  // Loading
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 2400); return () => clearTimeout(t); }, []);

  // Browser persistence
  useEffect(() => {
    try {
      const storedCart = window.localStorage.getItem("altitude-cart");
      const storedWishlist = window.localStorage.getItem("altitude-wishlist");
      const storedFit = window.localStorage.getItem("altitude-fit-profile");

      if (storedCart) {
        const parsed = JSON.parse(storedCart);
        setCartItems(Array.isArray(parsed) ? parsed : []);
      }

      if (storedWishlist) {
        const parsed = JSON.parse(storedWishlist);
        const ids = Array.isArray(parsed) ? parsed.map((item: any) => typeof item === "number" ? item : item.id) : [];
        setWishlist(ids.map((id: number) => PRODUCTS.find(product => product.id === id)).filter(Boolean));
      }

      if (storedFit) {
        const parsed = JSON.parse(storedFit);
        setFitProfile(parsed);
        setFitDraft(parsed);
      }
    } catch {
      window.localStorage.removeItem("altitude-cart");
      window.localStorage.removeItem("altitude-wishlist");
      window.localStorage.removeItem("altitude-fit-profile");
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    window.localStorage.setItem("altitude-cart", JSON.stringify(cartItems));
  }, [cartItems, storageReady]);

  useEffect(() => {
    if (!storageReady) return;
    window.localStorage.setItem("altitude-wishlist", JSON.stringify(wishlist.map(item => item.id)));
  }, [wishlist, storageReady]);

  useEffect(() => {
    if (!storageReady) return;
    if (fitProfile) window.localStorage.setItem("altitude-fit-profile", JSON.stringify(fitProfile));
    else window.localStorage.removeItem("altitude-fit-profile");
  }, [fitProfile, storageReady]);

  // Scroll
  useEffect(() => {
    const fn = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setShowTop(y > 600);
      if (shopRef.current) {
        const r = shopRef.current.getBoundingClientRect();
        setStickyProduct(r.bottom < 0 ? PRODUCTS[0] : null);
      }
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Cursor
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) { cursorRef.current.style.left = e.clientX - 4 + "px"; cursorRef.current.style.top = e.clientY - 4 + "px"; }
      if (ringRef.current) { ringRef.current.style.left = e.clientX - 18 + "px"; ringRef.current.style.top = e.clientY - 18 + "px"; }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const on = () => ringRef.current?.classList.add("hov");
    const off = () => ringRef.current?.classList.remove("hov");
    document.querySelectorAll("a,button,select").forEach(e => { e.addEventListener("mouseenter", on); e.addEventListener("mouseleave", off); });
  }, [loaded, searchOpen]);

  // Search autofocus
  useEffect(() => { if (searchOpen && searchRef.current) searchRef.current.focus(); }, [searchOpen]);

  // Currency formatting
  const fmt = useCallback((usdPrice: number) => {
    const val = (usdPrice * currency.rate).toFixed(0);
    return `${currency.symbol}${Number(val).toLocaleString()}`;
  }, [currency]);

  // Toast
  const toast = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, msg }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3200);
  }, []);

  const selectQuickSize = useCallback((product: Product | null, size: string) => {
    setSelSize(size);
    setSelColor(product ? getDefaultColor(product, size)?.name || null : null);
  }, []);

  const selectStickySize = useCallback((product: Product, size: string) => {
    setStickySel(size);
    setStickyColor(getDefaultColor(product, size)?.name || null);
  }, []);

  // Cart
  const addToCart = useCallback((p: Product, size: string | null = null, color: string | null = null) => {
    const selectedSize = size || getDefaultSize(p);
    const selectedColor = getSelectedColor(p, selectedSize, color);
    if (!selectedColor || selectedColor.stock === 0) {
      toast("Please choose an in-stock color");
      return;
    }
    const k = `${p.id}-${selectedSize}-${selectedColor.name}`;
    setCartItems(prev => {
      const ex = prev.find(i => i._k === k);
      if (ex) return prev.map(i => i._k === k ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...p, _k: k, size: selectedSize, color: selectedColor.name, colorValue: selectedColor.value, images: selectedColor.images, qty: 1 }];
    });
    toast(`✦ ${p.name} added to cart`);
    setCartOpen(true);
  }, [toast]);

  // Wishlist
  const toggleWishlist = useCallback((p: any) => {
    setWishlist(prev => {
      const ex = prev.find(i => i.id === p.id);
      if (ex) { toast("Removed from wishlist"); return prev.filter(i => i.id !== p.id); }
      toast(`✦ ${p.name} saved`);
      return [...prev, p];
    });
  }, [toast]);
  const inWL = (id: number) => wishlist.some(i => i.id === id);

  // Recently Viewed
  const trackView = useCallback((p: any) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(x => x.id !== p.id);
      return [p, ...filtered].slice(0, 8);
    });
  }, []);

  // Promo code
  const applyPromo = () => {
    const pct = PROMO_CODES[promoCode.trim().toUpperCase()];
    if (pct) { setAppliedPromo({ code: promoCode.toUpperCase(), pct }); toast(`✦ ${pct}% discount applied!`); }
    else toast("Invalid promo code");
    setPromoCode("");
  };

  // Filtered / sorted
  const filtered = useMemo(() => PRODUCTS
    .filter(p => activeCategory === "All" || p.category === activeCategory)
    .sort((a, b) => {
      if (activeSort === "Price: Low-High") return a.price - b.price;
      if (activeSort === "Price: High-Low") return b.price - a.price;
      if (activeSort === "Sale Items") return (b.oldPrice ? 1 : 0) - (a.oldPrice ? 1 : 0);
      if (activeSort === "New Arrivals") return (b.badge === "New" ? 1 : 0) - (a.badge === "New" ? 1 : 0);
      return 0;
    }), [activeCategory, activeSort]);

  // Search results
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.badge || "").toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  // Cart totals
  const cartSubtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const discountAmt = appliedPromo ? Math.round(cartSubtotal * appliedPromo.pct / 100) : 0;
  const cartTotal = cartSubtotal - discountAmt;
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  // Quiz
  const handleQuiz = (key: string, ans: string) => {
    const nxt = { ...quizAns, [key]: ans };
    setQuizAns(nxt);
    if (quizStep < SIZE_QUIZ.length - 1) setQuizStep(s => s + 1);
    else {
      const hi = SIZE_QUIZ[0].options.indexOf(nxt.height);
      const bi = ["Slender", "Athletic", "Curvy", "Full-Figured"].indexOf(nxt.build);
      const idx = Math.min(Math.max(hi + Math.floor(bi / 2), 0), 5);
      setQuizRes(["XS", "S", "M", "L", "XL", "2X"][idx]);
    }
  };
  const resetQuiz = () => { setQuizStep(0); setQuizAns({}); setQuizRes(null); };

  const saveFitProfile = () => {
    if (!fitDraft.heightCm) {
      toast("Add your height to save My Fit");
      return;
    }
    setFitProfile(fitDraft);
    setFitOpen(false);
    toast("My Fit profile saved");
  };

  const clearFitProfile = () => {
    setFitProfile(null);
    setFitDraft(emptyFitProfile);
    toast("My Fit profile cleared");
  };

  // Outfit
  const addToOutfit = (p: any, tab: string) => {
    const m: Record<string, string> = { Tops: "top", Bottoms: "bottom", Layers: "layer", Dresses: "bottom" };
    setOutfit(o => ({ ...o, [m[tab]]: p }));
    toast("✦ Added to your look");
  };

  // Reviews
  const allReviews = (id: number) => [...(REVIEWS[id] || []), ...(userReviews[id] || [])];
  const submitReview = (productId: number) => {
    if (!reviewDraft.text || !reviewDraft.author || !reviewDraft.rating) { toast("Please fill all fields"); return; }
    const heightCm = Number((reviewDraft.height || "").replace(/\D/g, "")) || 0;
    const rev = {
      ...reviewDraft,
      heightCm,
      heightRange: heightCm >= 185 ? "185-190 cm" : heightCm >= 180 ? "180-185 cm" : "173-180 cm",
      fitNote: reviewDraft.text,
      date: "Apr 2026",
    };
    setUserReviews(prev => ({ ...prev, [productId]: [...(prev[productId] || []), rev] }));
    setReviewDraft({ rating: 0, text: "", author: "", height: "", sizePurchased: "", fitRating: "True length" });
    setShowReviewForm(false);
    setHoverStar(0);
    toast("✦ Review submitted — thank you!");
  };

  const bannerH = promoBanner ? 41 : 0;

  return (
    <div className={`app-shell ${dark ? "theme-dark" : "theme-light"}`}>
      <div className="cur" ref={cursorRef} />
      <div className="cur-ring" ref={ringRef} />

      {/* TOASTS */}
      <div className="toast-c">{toasts.map(t => <div key={t.id} className="toast">{t.msg}</div>)}</div>

      {/* LOADING */}
      <div className={`ls${loaded ? " out" : ""}`}>
        <div className="ls-logo">ALTI<span>TUDE</span></div>
        <div className="ls-bw"><div className="ls-b" /></div>
        <div className="ls-t">For Women Who Stand Above</div>
      </div>

      {/* BACK TO TOP */}
      <button className={`btt${showTop ? " vis" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>

      {/* PROMO BANNER */}
      {promoBanner && (
        <div className="promo-banner" style={{ top: 0, position: "sticky", zIndex: 999 }}>
          {appliedPromo
            ? <><span className="promo-tag">ACTIVE</span> <span>{appliedPromo.pct}% off applied with</span> <strong style={{ color: "var(--gold)", letterSpacing: ".15em" }}>{appliedPromo.code}</strong> <span>— use at checkout</span></>
            : <>
              <span>✦ New season arrivals — use code</span>
              <strong>ALTITUDE15</strong>
              <span>for 15% off your first order ✦</span>
              <div className="promo-input-wrap">
                <input className="promo-input" placeholder="Enter code" value={promoCode} onChange={e => setPromoCode(e.target.value)} onKeyDown={e => e.key === "Enter" && applyPromo()} />
                <button className="promo-btn" onClick={applyPromo}>Apply</button>
              </div>
            </>
          }
          <button className="promo-close" onClick={() => setPromoBanner(false)}>✕</button>
        </div>
      )}

      {/* SEARCH OVERLAY */}
      <div className={`search-overlay${searchOpen ? " open" : ""}`}>
        <div className="search-input-wrap">
          <span className="search-icon">⌕</span>
          <input ref={searchRef} className="search-input" placeholder="Search pieces, styles, categories…"
            value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            onKeyDown={e => e.key === "Escape" && setSearchOpen(false)} />
          <button className="search-close" onClick={() => { setSearchOpen(false); setSearchQuery(""); }}>✕</button>
        </div>
        {searchQuery && (
          <>
            <div className="search-hint">{searchResults.length} result{searchResults.length !== 1 ? "s" : ""} for &ldquo;{searchQuery}&rdquo;</div>
            <div className="search-results">
              {searchResults.length === 0
                ? <div style={{ fontFamily: "var(--font-d)", fontStyle: "italic", fontSize: "20px", color: "var(--text-dim)", padding: "20px 0" }}>No pieces found — try a category or style</div>
                : searchResults.map((p, i) => (
                  <div key={p.id} className="search-result" onClick={() => { window.location.href = `/products/${p.slug}`; }}>
                    <div className="search-result-img"><ProductVisual product={p} index={p.id - 1} /></div>
                    <div style={{ flex: 1 }}>
                      <div className="search-result-name">{p.name}</div>
                      <div className="search-result-meta">{p.category} · {fmt(p.price)}</div>
                    </div>
                    {(() => {
                      const rating = avgRating(p.id);
                      return rating ? <Stars rating={parseFloat(rating)} size={11} /> : null;
                    })()}
                    <span style={{ fontSize: "18px", color: "var(--text-dim)" }}>→</span>
                  </div>
                ))
              }
            </div>
          </>
        )}
        {!searchQuery && (
          <div className="search-hint">Popular: Maxi Dress, Wide Leg, Blazer, Knitwear</div>
        )}
      </div>

      {/* STICKY ADD-TO-CART BAR */}
      <div className={`sticky-bar${stickyProduct ? " visible" : ""}`}>
        <div>
          <div className="sticky-prod-name">{stickyProduct?.name || "ALTITUDE"}</div>
          <div className="sticky-price">{stickyProduct ? fmt(stickyProduct.price) : ""}</div>
        </div>
        {stickyProduct && (
          <div className="sticky-sizes">
            {stickyProduct.sizes.map((s: string) => (
              <button key={s} className={`sticky-sz${stickySel === s ? " act" : ""}`} onClick={() => selectStickySize(stickyProduct, s)}>{s}</button>
            ))}
          </div>
        )}
        {stickyProduct && stickySel && (
          <div className="sticky-sizes">
            {stickyProduct.variants[stickySel].map((color: any) => (
              <button
                key={color.name}
                className={`color-swatch small${stickyColor === color.name ? " act" : ""}`}
                disabled={color.stock === 0}
                title={color.name}
                onClick={() => setStickyColor(color.name)}
              >
                <span style={{ background: color.value }} />
              </button>
            ))}
          </div>
        )}
        <div className="sticky-right">
          {stickyProduct && (
            <button className="btn-p" style={{ padding: "12px 32px" }} onClick={() => addToCart(stickyProduct, stickySel, stickyColor)}>
              Add to Cart
            </button>
          )}
        </div>
      </div>

      {/* SIZE QUIZ */}
      <div className={`qo${quizOpen ? " open" : ""}`} onClick={() => setQuizOpen(false)}>
        <div className="qb" onClick={e => e.stopPropagation()}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <span style={{ fontSize: "9px", letterSpacing: ".3em", textTransform: "uppercase", color: "var(--gold)" }}>Size Recommender</span>
            <button className="dr-cl" onClick={() => setQuizOpen(false)}>✕</button>
          </div>
          {!quizRes ? (
            <>
              <div className="q-prog">{SIZE_QUIZ.map((_, i) => <div key={i} className={`q-pd${i <= quizStep ? " done" : ""}`} />)}</div>
              <div className="q-step">Step {quizStep + 1} of {SIZE_QUIZ.length}</div>
              <div className="q-q">{SIZE_QUIZ[quizStep].q}</div>
              <div className="q-opts">
                {SIZE_QUIZ[quizStep].options.map(o => (
                  <button key={o} className={`q-opt${quizAns[SIZE_QUIZ[quizStep].key] === o ? " sel" : ""}`}
                    onClick={() => handleQuiz(SIZE_QUIZ[quizStep].key, o)}>{o}</button>
                ))}
              </div>
            </>
          ) : (
            <div style={{ textAlign: "center", paddingTop: "10px" }}>
              <div style={{ fontFamily: "var(--font-d)", fontSize: "13px", fontStyle: "italic", color: "var(--gold)", marginBottom: "16px" }}>Your Altitude Size</div>
              <div className="q-res-sz">{quizRes}</div>
              <div style={{ fontSize: "12px", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--text-dim)", marginTop: "8px" }}>Recommended for you</div>
              <p style={{ fontSize: "13px", color: "var(--text-dim)", lineHeight: "1.9", marginTop: "20px" }}>
                Based on your answers, we recommend <strong style={{ color: "var(--gold)" }}>{quizRes}</strong> — with a {SIZES_TABLE.find(s => s.label === quizRes)?.inseam} inseam.
              </p>
              <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "32px" }}>
                <button className="btn-p" onClick={() => setQuizOpen(false)}>Shop My Size</button>
                <button className="btn-g" onClick={resetQuiz}>Retake</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* WISHLIST */}
      <Wishlist
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlist={wishlist}
        onToggleWishlist={toggleWishlist}
        onAddToCart={addToCart}
        fmt={fmt}
      />

      {/* CART */}
      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        cartTotal={cartTotal}
        cartSubtotal={cartSubtotal}
        discountAmt={discountAmt}
        appliedPromo={appliedPromo}
        promoCode={promoCode}
        onPromoCodeChange={setPromoCode}
        onApplyPromo={applyPromo}
        fmt={fmt}
      />

      {/* QUICK VIEW */}
      <QuickView
        isOpen={!!quickView}
        onClose={() => setQuickView(null)}
        product={quickView}
        selSize={selSize}
        selColor={selColor}
        onSizeSelect={(size) => selectQuickSize(quickView, size)}
        onColorSelect={setSelColor}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        inWishlist={quickView ? inWL(quickView.id) : false}
        allReviews={allReviews}
        userReviews={userReviews}
        showReviewForm={showReviewForm}
        onToggleReviewForm={() => setShowReviewForm(v => !v)}
        reviewDraft={reviewDraft}
        onReviewDraftChange={setReviewDraft}
        onSubmitReview={submitReview}
        hoverStar={hoverStar}
        onHoverStar={setHoverStar}
        fitProfile={fitProfile}
        fmt={fmt}
      />

      <MyFitPanel
        isOpen={fitOpen}
        profile={fitProfile}
        draft={fitDraft}
        onDraftChange={setFitDraft}
        onSave={saveFitProfile}
        onClear={clearFitProfile}
        onClose={() => setFitOpen(false)}
      />

      {/* NAV */}
      <Nav
        scrolled={scrolled}
        dark={dark}
        onToggleDark={() => setDark(d => !d)}
        onSearchOpen={() => setSearchOpen(true)}
        onQuizOpen={() => { resetQuiz(); setQuizOpen(true); }}
        onFitOpen={() => setFitOpen(true)}
        onWishlistOpen={() => setWishlistOpen(true)}
        onCartOpen={() => setCartOpen(true)}
        wishlistCount={wishlist.length}
        cartCount={cartCount}
        promoBanner={promoBanner}
      />

      {/* HERO */}
      <Hero
        promoBanner={promoBanner}
        onQuizOpen={() => { resetQuiz(); setQuizOpen(true); }}
      />

      {/* MARQUEE */}
      <div className="mq-s">
        <div className="mq-t">
          {Array(4).fill(["Designed for the Long Leg", "Extended Inseams as Standard", "Fashion at Full Height", "Proportioned for Tall Women", "No Alterations Required"]).flat()
            .map((t, i) => <span key={i} className="mq-i">{t}<span className="mq-d" /></span>)}
        </div>
      </div>

      <section className="sec" id="why-tall-first" style={{ background: "var(--black)" }}>
        <div className="sec-head au">
          <div className="sec-lbl">Why Tall-First?</div>
          <h2 className="sec-ttl">The pattern starts<br/><em>where you are</em></h2>
        </div>
        <div className="identity-grid">
          {[
            ["173 cm+ baseline", "We do not stretch standard sizing upward. Every block begins with tall proportions."],
            ["Length is data", "Inseam, torso, sleeve, and silhouette notes are visible before you commit."],
            ["Fit without apology", "No ankle gap, no accidental crop, no sleeves pretending three-quarter was the plan."],
          ].map(([title, body]) => (
            <div key={title} className="identity-card">
              <div className="fi-ttl">{title}</div>
              <div className="fi-desc">{body}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="fit-promise" style={{ background: "var(--charcoal)" }}>
        <div className="fit-promise">
          <div>
            <div className="sec-lbl">Fit Promise</div>
            <h2 className="sec-ttl">Length confidence,<br/><em>built in</em></h2>
          </div>
          <div>
            <p className="mi-desc">If the promised length is wrong, returns are free. Your My Fit profile helps surface the pieces most likely to work for your height, inseam, and usual fit issue.</p>
            <button className="btn-p" style={{ marginTop: "28px" }} onClick={() => setFitOpen(true)}>
              {fitProfile ? "Edit My Fit" : "Create My Fit"}
            </button>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <Collections collections={COLLECTIONS} />

      {/* SHOP */}
      <section className="sec" id="shop" ref={shopRef} style={{ background: "var(--charcoal)" }}>
        <div className="sec-head au">
          <div className="sec-lbl">New Arrivals</div>
          <h2 className="sec-ttl">The <em>altitude</em><br/>edit</h2>
        </div>
        <div className="filter-bar">
          {CATEGORIES.map(c => (
            <button key={c.slug} className={`fb${activeCategory === c.name ? " act" : ""}`} onClick={() => setActiveCategory(c.name)}>{c.name}</button>
          ))}
          <select className="sort-sel" value={activeSort} onChange={e => setActiveSort(e.target.value)}>
            {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", margin: "-24px 0 36px" }}>
          {CATEGORIES.filter(c => c.slug !== "all").map(c => (
            <a key={c.slug} href={`/categories/${c.slug}`} style={{ fontSize: "9px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--text-dim)", textDecoration: "none" }}>
              / {c.name}
            </a>
          ))}
        </div>
        {filtered.length === 0
          ? <div style={{ textAlign: "center", padding: "80px 0", fontFamily: "var(--font-d)", fontSize: "20px", fontStyle: "italic", color: "var(--text-dim)" }}>No pieces in this category yet</div>
          : <div className="pg">
            {filtered.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                index={i}
                inWishlist={inWL(p.id)}
                onToggleWishlist={toggleWishlist}
                onAddToCart={addToCart}
                onQuickView={(p) => { setQuickView(p); setSelSize(null); setSelColor(null); trackView(p); }}
                allReviews={allReviews}
                fitMessage={getFitMessage(p, fitProfile)}
              />
            ))}
          </div>
        }
      </section>

      {/* RECENTLY VIEWED */}
      {recentlyViewed.length > 0 && (
        <div className="rv-section">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "28px" }}>
            <div>
              <div className="sec-lbl" style={{ marginBottom: "8px" }}>Recently Viewed</div>
              <div style={{ fontFamily: "var(--font-d)", fontSize: "28px", fontWeight: 300 }}>Pick up where you <em style={{ fontStyle: "italic", color: "var(--gold)" }}>left off</em></div>
            </div>
            <button style={{ background: "none", border: "none", cursor: "none", fontSize: "10px", letterSpacing: ".18em", textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-b)" }} onClick={() => setRecentlyViewed([])}>Clear</button>
          </div>
          <div className="rv-scroll">
            {recentlyViewed.map((p, i) => (
              <div key={p.id} className="rv-card" onClick={() => { setQuickView(p); setSelSize(null); setSelColor(null); }}>
                <div className="rv-img">
                  <div className="pi" style={{ position: "absolute", inset: 0 }}><ProductVisual product={p} index={p.id - 1} /></div>
                </div>
                <div className="rv-name">{p.name}</div>
                <div className="rv-price">{fmt(p.price)}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OUTFIT BUILDER */}
      <OutfitBuilder
        outfit={outfit}
        outfitTab={outfitTab}
        onSetOutfitTab={setOutfitTab}
        onAddToOutfit={addToOutfit}
        onRemoveFromOutfit={(slot) => setOutfit(o => ({ ...o, [slot]: null }))}
        onAddAllToCart={() => Object.values(outfit).filter(Boolean).forEach((p: any) => addToCart(p))}
        fmt={fmt}
      />

      {/* LOOKBOOK */}
      <Lookbook lookbook={LOOKBOOK} />

      <section className="sec" style={{ background: "var(--black)" }}>
        <div className="sec-head au">
          <div className="sec-lbl">Tall Styling Notes</div>
          <h2 className="sec-ttl">Proportion cues<br/><em>by piece</em></h2>
        </div>
        <div className="identity-grid">
          {PRODUCTS.slice(0, 3).map(product => (
            <a key={product.id} href={`/products/${product.slug}`} className="identity-card" style={{ color: "inherit", textDecoration: "none" }}>
              <div className="fi-ttl">{product.name}</div>
              <div className="fit-tags" style={{ marginTop: "14px" }}>
                {product.tallFitTags.slice(0, 2).map(tag => <span key={tag}>{tag}</span>)}
              </div>
              <div className="fi-desc">{getFitMessage(product, fitProfile)}</div>
            </a>
          ))}
        </div>
      </section>

      {/* FEATURE STRIP */}
      <div className="fs">
        {[{ i: "📐", t: "True Tall Sizing", d: "Every piece starts with tall-first measurements." }, { i: "✂️", t: "Precision Tailoring", d: "Extended inseams built into the original pattern." }, { i: "🚚", t: "Free Returns", d: "Fit guarantee on every order, no questions asked." }, { i: "♻️", t: "Conscious Craft", d: "Sustainable fabrics as our baseline, not a premium." }].map(f => (
          <div key={f.t} className="fi">
            <span className="fi-ico">{f.i}</span>
            <div className="fi-ttl">{f.t}</div>
            <div className="fi-desc">{f.d}</div>
          </div>
        ))}
      </div>

      {/* EDITORIAL */}
      <section className="ed-s" id="editorial">
        <div className="ed-v">
          <div className="ed-vi">
            <div className="ed-fig" style={{ animation: "float 6s ease-in-out infinite" }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "12px" }}>
                <div style={{ width: "1px", height: "80px", background: "linear-gradient(to bottom,transparent,var(--gold),transparent)" }} />
                <span style={{ fontFamily: "var(--font-d)", fontSize: "13px", fontStyle: "italic", color: "rgba(201,169,110,.5)", letterSpacing: ".15em" }}>altitude</span>
                <div style={{ width: "1px", height: "80px", background: "linear-gradient(to bottom,transparent,var(--gold),transparent)" }} />
              </div>
              <div style={{ position: "absolute", bottom: "-20px", right: "-20px", width: "100px", height: "100px", border: "1px solid rgba(201,169,110,.3)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-d)", fontSize: "11px", fontStyle: "italic", color: "var(--gold)", textAlign: "center", lineHeight: "1.4", background: "var(--black)" }}>SS<br/>26</div>
            </div>
          </div>
        </div>
        <div className="ed-t">
          <div className="sec-lbl asl">Our Manifesto</div>
          <blockquote className="ed-q au d1">"Fashion was built<br/>for a body that<strong>isn't yours.</strong></blockquote>
          <p className="ed-b au d2">We started ALTITUDE because tall women have been an afterthought for too long. We rebuilt every pattern from the ground up — starting with 173 cm as our minimum, not our maximum.</p>
          <a href="#" className="btn-p au d3" style={{ alignSelf: "flex-start" }}>Read Our Story</a>
          <div className="ed-sig">— Sofia &amp; Maren, Co-founders</div>
        </div>
      </section>

      {/* SIZE GUIDE */}
      <section className="sec" id="size-guide">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "20px", marginBottom: "72px" }}>
          <div className="sec-head au" style={{ margin: 0 }}>
            <div className="sec-lbl">True Tall Sizing</div>
            <h2 className="sec-ttl">Find your <em>fit</em></h2>
          </div>
          <button className="btn-p" onClick={() => { resetQuiz(); setQuizOpen(true); }}>Take the Size Quiz ✦</button>
        </div>
        <div className="sz-wrap">
          <table className="sz-t">
            <thead><tr><th>Size</th><th>Height Range</th><th>Chest</th><th>Waist</th><th>Inseam</th></tr></thead>
            <tbody>
              {SIZES_TABLE.map(s => (
                <tr key={s.label}>
                  <td style={{ color: "var(--gold)", fontFamily: "var(--font-d)", fontSize: "16px" }}>{s.label}</td>
                  <td>{s.height}</td><td>{s.chest}</td><td>{s.waist}</td>
                  <td style={{ color: "var(--gold-lt)" }}>{s.inseam}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="sec" style={{ background: "var(--charcoal)" }}>
        <div className="sec-head au" style={{ textAlign: "center" }}>
          <div className="sec-lbl" style={{ justifyContent: "center" }}>Community</div>
          <h2 className="sec-ttl">Worn at <em>altitude</em></h2>
        </div>
        <div className="ig-g">
          {IG_POSTS.map(post => (
            <div key={post.id} className="ig-p">
              <div className="ig-bg"><IgVisual post={post} /></div>
              <div className="ig-ov">
                <div className="ig-likes">♥ {post.likes.toLocaleString()}</div>
                <div className="ig-tag">{post.tag}</div>
                <div className="ig-cap">{post.caption}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="ig-handle">@altitude.official</div>
      </section>

      {/* TESTIMONIALS */}
      <section className="sec" style={{ background: "var(--black)" }}>
        <div className="sec-head au">
          <div className="sec-lbl">Reviews</div>
          <h2 className="sec-ttl">Women who<br/><em>stand out</em></h2>
        </div>
        <div className="tm-g">
          {[{ text: "I've never owned a dress that actually reached my ankles. The Maxi is everything.", author: "Priya N.", height: "6'1\"", rating: 5 }, { text: "The blazer fits my arms AND my torso. I cried. This brand changed my wardrobe.", author: "Charlotte W.", height: "5'11\"", rating: 5 }, { text: "Finally — trousers that break on my shoe. I don't know what I did before Altitude.", author: "Amara D.", height: "6'0\"", rating: 5 }]
            .map((t, i) => (
              <div key={i} className={`tm-c au d${i + 1}`}>
                <div className="stars-row"><Stars rating={t.rating} size={13} /></div>
                <div className="tm-txt">&ldquo;{t.text}&rdquo;</div>
                <div className="tm-auth">{t.author}</div>
                <div className="tm-ht">{t.height}</div>
              </div>
            ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="nl-s" style={{ background: "var(--charcoal)" }}>
        <div className="sec-lbl ai" style={{ justifyContent: "center" }}>Join the Community</div>
        <h2 className="nl-ttl au d1">Dress for<br/>your <em>altitude.</em></h2>
        <p className="nl-sub au d2">Early access, tall-first editorials, and exclusive drops.<br/>For women who were always meant to stand out.</p>
        <div className="nl-f au d3">
          <input className="nl-i" type="email" placeholder="Your email address" />
          <button className="nl-b">Subscribe</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="ft-g">
          <div>
            <div className="ft-n">ALTI<span>TUDE</span></div>
            <div className="ft-tag">Fashion engineered for women 173 cm and above. No alterations. No compromises.</div>
          </div>
          {[{ title: "Shop", links: ["New Arrivals", "Dresses", "Trousers", "Outerwear", "Workwear", "Eveningwear", "Sale"] }, { title: "Help", links: ["Size Guide", "Size Quiz", "Shipping", "Returns", "Care Guide", "FAQ", "Contact"] }, { title: "Brand", links: ["Our Story", "Lookbook", "Sustainability", "Press", "Careers"] }]
            .map(col => (
              <div key={col.title}>
                <div className="ft-ctl">{col.title}</div>
                <ul className="ft-lks">{col.links.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul>
              </div>
            ))}
        </div>
        <div className="ft-bot">
          <span>© 2026 Altitude. All rights reserved.</span>
          <div className="ft-soc">{["Instagram", "Pinterest", "TikTok", "Newsletter"].map(s => <a key={s} href="#">{s}</a>)}</div>
        </div>
      </footer>
    </div>
  );
}
