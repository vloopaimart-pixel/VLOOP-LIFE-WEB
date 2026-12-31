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
        <a className="vloop-product-calculator" href="#smartpad">Open SmartPad calculator ↗</a>
      </div>
    </article>
  );
}

export function VloopMarketplaceProducts() {
  const [filter, setFilter] = useState<Filter>("All");
  const visibleProducts = demoProducts.filter(product => filter === "All" || product.segment === filter);

  return (
    <section className="vloop-products-section" aria-labelledby="vloop-products-title">
      <div className="section-heading">
        <div><div className="eyebrow">MARKETPLACE · PRODUCT CARD SYSTEM</div>
          <h2 id="vloop-products-title">Discover everyday picks</h2>
          <p>Filter sample listings and open their product details.</p>
        </div>
        <span className="demo-pill">Illustrative demo catalogue</span>
      </div>
      <div className="vloop-product-filters" role="group" aria-label="Filter sample products">
        {filters.map(option => <button key={option} type="button" className={filter === option ? "active" : ""} aria-pressed={filter === option} onClick={() => setFilter(option)}>{option === "All" ? "All products" : option === "B2C" ? "B2C · Everyday" : "C2C · Community"}</button>)}
        <span>{visibleProducts.length} sample items</span>
      </div>
      <div className="vloop-products-grid">
        {visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
      <p className="vloop-products-disclaimer">Demo catalogue only. These are not live products or merchant offers. No seller, stock, market price, checkout or transaction is connected. SmartPoints shown are estimates only; eligible purchases require verification.</p>
    </section>
  );
}
