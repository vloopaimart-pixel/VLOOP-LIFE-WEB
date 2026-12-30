"use client";

import { useMemo, useState } from "react";

type Category = "All" | "Everyday" | "Homemade" | "Fashion" | "Electronics" | "Services" | "Business";

type Product = {
  id: number;
  name: string;
  category: Exclude<Category, "All">;
  price: number;
  seller: string;
  mark: string;
  description: string;
};

const products: Product[] = [
  { id: 1, name: "Fresh Kerala Grocery Box", category: "Everyday", price: 800, seller: "VLOOP Local Store", mark: "🥬", description: "Daily essentials from nearby sellers" },
  { id: 2, name: "Homemade Banana Chips", category: "Homemade", price: 160, seller: "Community Kitchen", mark: "🍌", description: "Small-batch homemade favourite" },
  { id: 3, name: "Everyday Cotton Tote", category: "Fashion", price: 240, seller: "Local Makers", mark: "👜", description: "Reusable everyday carry" },
  { id: 4, name: "Wireless Earbuds", category: "Electronics", price: 1_200, seller: "VLOOP Demo Electronics", mark: "🎧", description: "Simple everyday audio" },
  { id: 5, name: "Home Appliance Service", category: "Services", price: 400, seller: "Verified Service Partner", mark: "🛠️", description: "Book a local service partner" },
  { id: 6, name: "Business Supply Pack", category: "Business", price: 2_000, seller: "VLOOP Business Desk", mark: "📦", description: "Bulk essentials for small businesses" }
];

const categories: Category[] = ["All", "Everyday", "Homemade", "Fashion", "Electronics", "Services", "Business"];
const formatPrice = (amount: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
const pointsFor = (amount: number) => Math.floor(Math.max(0, amount) / 40);

export default function HomePage() {
  const [category, setCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");
  const [amount, setAmount] = useState("400");
  const [saved, setSaved] = useState<number[]>([]);
  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [product.name, product.seller, product.category].join(" ").toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }), [category, search]);
  const purchaseAmount = Number(amount);
  const estimatedPoints = Number.isFinite(purchaseAmount) && purchaseAmount > 0 ? pointsFor(purchaseAmount) : 0;

  return (
    <main>
      <div className="top-strip">VLOOP LIFE WEB <span>DEMO PREVIEW · NO LIVE PAYMENTS</span></div>
      <header className="header">
        <a className="brand" href="#" aria-label="VLOOP home"><span className="brand-mark">V</span><span>VLOOP<span className="brand-light"> LIFE</span><small>Smarter Commerce. Trusted Rewards.</small></span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#marketplace">Marketplace</a><a href="#benefits">Weekly Benefits</a><a href="#care">Care Club</a>
        </nav>
        <button className="help-button" onClick={() => document.getElementById("market-search")?.focus()}>How can I help?</button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> VLOOP AI MART · MARKETPLACE</div>
          <h1>Shop smarter.<br /><span>Grow together.</span></h1>
          <p>Discover everyday products, homemade favourites, local services and business supplies — all in one simple marketplace.</p>
          <a className="primary-button" href="#marketplace">Explore Marketplace <span>→</span></a>
          <div className="hero-note">Kerala, India <b>·</b> Demo location</div>
        </div>
        <div className="hero-visual" aria-label="Marketplace categories illustration">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-tile tile-main"><span>🛍️</span><b>VLOOP</b><small>Marketplace</small></div>
          <div className="hero-tile tile-small tile-top">🥬 <small>Everyday</small></div>
          <div className="hero-tile tile-small tile-right">🏡 <small>Homemade</small></div>
          <div className="hero-tile tile-small tile-bottom">🤝 <small>Community</small></div>
        </div>
      </section>

      <section className="trust-row">
        <div><span>01</span><b>Commerce First</b><small>One easy marketplace</small></div>
        <div><span>02</span><b>Rewards Second</b><small>Clear SmartPoints rules</small></div>
        <div><span>03</span><b>Community Third</b><small>Care Club stays separate</small></div>
      </section>

      <section className="market-section section-wrap" id="marketplace">
        <div className="section-heading"><div><div className="eyebrow">DISCOVER VLOOP</div><h2>Marketplace for everyday life</h2><p>Explore products and services from local sellers and businesses.</p></div><span className="demo-pill">Sample listings</span></div>
        <div className="search-box"><span>⌕</span><input id="market-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products, stores and services..." /><kbd>Search</kbd></div>
        <div className="category-row" aria-label="Filter products">
          {categories.map((item) => <button key={item} className={category === item ? "category active" : "category"} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <div className="product-grid">
          {visibleProducts.map((product) => <article className="product-card" key={product.id}>
            <div className="product-art"><span>{product.mark}</span><button className={saved.includes(product.id) ? "save saved" : "save"} aria-label="Save item" onClick={() => setSaved((current) => current.includes(product.id) ? current.filter((id) => id !== product.id) : [...current, product.id])}>{saved.includes(product.id) ? "♥" : "♡"}</button></div>
            <div className="product-info"><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><div className="seller">{product.seller}</div><div className="price-row"><strong>{formatPrice(product.price)}</strong><span>Market Price</span></div><div className="points-label">✦ Earn {pointsFor(product.price)} SmartPoints <small>· demo estimate</small></div></div>
          </article>)}
          {visibleProducts.length === 0 && <div className="empty-state">No matching listings. Try another search or category.</div>}
        </div>
      </section>

      <section className="benefits-section section-wrap" id="benefits">
        <div className="benefit-card">
          <div className="benefit-copy"><div className="eyebrow gold">VLOOP CUSTOMER BENEFITS</div><h2>More than shopping.<br /><span>Shared value.</span></h2><p>VLOOP plans a weekly customer-benefit programme supported by the company’s eligible business profits. No separate entry fee is charged for this preview concept.</p><div className="benefit-tags"><span>NO SEPARATE ENTRY FEE</span><span>WEEKLY CAMPAIGN CONCEPT</span></div></div>
          <div className="benefit-side"><div className="benefit-icon">✦</div><h3>Weekly SmartCode<br />Benefit Campaign</h3><p>Campaign details, eligibility, benefit allocation and local terms will be published after review.</p><span className="status-label">PREVIEW CONCEPT · NOT LIVE</span></div>
        </div>
        <p className="legal-note">Customer-facing preview only. No draw, winner selection, payout or guaranteed profit share is operated by this demo. Any future campaign is subject to applicable local law and published terms.</p>
      </section>

      <section className="points-section section-wrap">
        <div className="points-panel"><div><div className="eyebrow">SIMPLE REWARD RULE</div><h2>Every eligible ₹40<br />earns 1 SmartPoint.</h2><p>SmartPoints are loyalty units earned through eligible purchases and activities within the VLOOP ecosystem. They have no independent cash value.</p></div><div className="points-calculator"><label htmlFor="amount">Try the SmartPoints calculator</label><div className="amount-input"><span>₹</span><input id="amount" inputMode="numeric" value={amount} onChange={(event) => setAmount(event.target.value.replace(/[^0-9]/g, ""))} /></div><div className="calc-result"><strong>{estimatedPoints}</strong><span>estimated SmartPoints</span></div><small>Illustrative calculation only. Eligibility and transaction verification are not connected in this preview.</small></div></div>
      </section>

      <section className="care-section section-wrap" id="care">
        <div className="care-card"><div className="care-symbol">♡</div><div className="care-copy"><div className="eyebrow">COMMUNITY THIRD</div><h2>Care Club</h2><p>A separate Social Impact initiative. Its records and contribution rules remain independent from Marketplace commerce and weekly customer benefits.</p><span className="care-rule">₹10 eligible contribution = 5 SmartPoints <small>· preview rule</small></span></div><span className="separate-label">SEPARATE SOCIAL IMPACT LEDGER</span></div>
      </section>

      <footer className="footer"><div className="footer-brand"><span className="brand-mark">V</span><b>VLOOP LIFE WEB</b></div><p>Smarter Commerce. Trusted Rewards.</p><small>VLOOP preview environment · Sample products and illustrative calculations only.</small><div className="footer-bottom">© 2026 VLOOP · Demo preview</div></footer>
    </main>
  );
}
