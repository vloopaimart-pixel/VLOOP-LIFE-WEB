"use client";

import { useMemo, useState } from "react";
import { calculateVloopValue } from "../lib/vloopMath";

type DemoProduct = {
  id: string;
  icon: string;
  segment: "B2C" | "C2C";
  category: string;
  title: string;
  description: string;
  detail: string;
  accent: string;
};

const demoProducts: DemoProduct[] = [
  { id: "daily", icon: "🧺", segment: "B2C", category: "Everyday essentials", title: "Everyday grocery basket", description: "A sample everyday essentials listing layout.", detail: "Example listing for household groceries. Brand, quantity, seller, stock and delivery information are not connected.", accent: "mint" },
  { id: "tech", icon: "🎧", segment: "B2C", category: "Electronics", title: "Wireless audio accessory", description: "A sample electronics listing layout.", detail: "Example listing for a personal audio accessory. Specifications, warranty, seller and availability are placeholders.", accent: "blue" },
  { id: "home", icon: "🏡", segment: "B2C", category: "Home & living", title: "Home storage essentials", description: "A sample home and living listing layout.", detail: "Example listing for home organisation. Dimensions, material, seller and delivery terms are not real offers.", accent: "violet" },
  { id: "maker", icon: "🧶", segment: "C2C", category: "Community handmade", title: "Community handmade gift", description: "A sample community-maker listing layout.", detail: "Example community-made item. Maker identity, craftsmanship details, fulfilment and availability require future verification.", accent: "gold" },
];

const filters = ["All", "B2C", "C2C"] as const;
type Filter = typeof filters[number];
const categories = ["All categories", ...Array.from(new Set(demoProducts.map(product => product.category)))];

function ProductCard({ product }: { product: DemoProduct }) {
  const [price, setPrice] = useState("");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const calculation = useMemo(
    () => calculateVloopValue(Number(price) || 0, "PURCHASE", "CASH"),
    [price]
  );
  const validPrice = price.trim() !== "" && Number.isFinite(Number(price)) && Number(price) > 0;

  return (
    <article className="vloop-product-card">
      <div className={`vloop-product-art ${product.accent}`}>
        <span className="vloop-product-demo">DEMO ITEM</span>
        <span className="vloop-product-emoji" aria-hidden="true">{product.icon}</span>
      </div>
      <div className="vloop-product-body">
        <span className="vloop-product-category">{product.segment} · {product.category}</span>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="vloop-seller-line"><span>Seller</span><b>Sample listing · Not connected</b></div>
        <label className="vloop-price-label" htmlFor={`price-${product.id}`}>Enter seller price to estimate</label>
        <div className="vloop-price-input"><span>₹</span><input id={`price-${product.id}`} type="number" min="0" step="0.01" inputMode="decimal" placeholder="Enter price" value={price} onChange={(event) => setPrice(event.target.value)} /></div>
        <div className="vloop-product-reward">
          <span>Estimated SmartPoints</span>
          <strong>{validPrice ? calculation.points : "—"}</strong>
          <small>{validPrice ? "₹40 = 1 point · demo estimate only" : "Add a price to calculate"}</small>
        </div>
        <button className="vloop-product-action" type="button" aria-expanded={detailsOpen} onClick={() => setDetailsOpen(value => !value)}>
          {detailsOpen ? "Hide product details" : "View product details"} <span>{detailsOpen ? "−" : "+"}</span>
        </button>
        {detailsOpen && <div className="vloop-product-details"><b>About this sample item</b><p>{product.detail}</p><span>DEMO ONLY · NOT AVAILABLE TO PURCHASE</span></div>}
        <a className="vloop-product-calculator" href={validPrice ? `/?smartpadAmount=${encodeURIComponent(price)}#smartpad` : "#smartpad"}>{validPrice ? "Use this price in SmartPad ↗" : "Open SmartPad calculator ↗"}</a>
      </div>
    </article>
  );
}

export function VloopMarketplaceProducts() {
  const [filter, setFilter] = useState<Filter>("All");
  const [category, setCategory] = useState("All categories");
  const [query, setQuery] = useState("");
  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return demoProducts.filter(product => {
      const matchesSegment = filter === "All" || product.segment === filter;
      const matchesCategory = category === "All categories" || product.category === category;
      const searchableText = `${product.title} ${product.category} ${product.description} ${product.segment}`.toLowerCase();
      return matchesSegment && matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [filter, category, query]);

  function clearFilters() {
    setFilter("All");
    setCategory("All categories");
    setQuery("");
  }

  return (
    <section className="vloop-products-section" aria-labelledby="vloop-products-title">
      <div className="section-heading">
        <div><div className="eyebrow">MARKETPLACE · PRODUCT DISCOVERY</div>
          <h2 id="vloop-products-title">Discover everyday picks</h2>
          <p>Search sample listings or filter by marketplace and category.</p>
        </div>
        <span className="demo-pill">Illustrative demo catalogue</span>
      </div>
      <label className="vloop-product-search">
        <span aria-hidden="true">⌕</span>
        <span className="sr-only">Search sample products</span>
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search products or categories…" />
        {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}
      </label>
      <div className="vloop-product-filters" role="group" aria-label="Filter sample products by marketplace">
        {filters.map(option => <button key={option} type="button" className={filter === option ? "active" : ""} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option === "All" ? "All products" : option === "B2C" ? "B2C · Everyday" : "C2C · Community"}</button>)}
        <label className="vloop-category-select">Category
          <select value={category} onChange={event => setCategory(event.target.value)}>
            {categories.map(option => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
        <span>{visibleProducts.length} sample items</span>
        {(query || filter !== "All" || category !== "All categories") && <button type="button" className="vloop-clear-filters" onClick={clearFilters}>Clear filters</button>}
      </div>
      <div className="vloop-products-grid">
        {visibleProducts.length ? visibleProducts.map(product => <ProductCard key={product.id} product={product} />) : <div className="vloop-products-empty"><b>No sample items found</b><span>Try another search or clear the filters.</span><button type="button" onClick={clearFilters}>Show all sample items</button></div>}
      </div>
      <p className="vloop-products-disclaimer">Demo catalogue only. These are not live products or merchant offers. No seller, stock, market price, checkout or transaction is connected. SmartPoints shown are estimates only; eligible purchases require verification.</p>
    </section>
  );
}
