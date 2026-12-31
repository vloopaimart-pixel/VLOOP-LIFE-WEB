"use client";

import { useMemo, useState } from "react";
import { calculateVloopValue } from "../lib/vloopMath";

type DemoProduct = {
  id: string;
  icon: string;
  category: string;
  title: string;
  description: string;
  accent: string;
};

const demoProducts: DemoProduct[] = [
  { id: "daily", icon: "🧺", category: "B2C · EVERYDAY", title: "Everyday grocery basket", description: "A sample everyday essentials listing layout.", accent: "mint" },
  { id: "tech", icon: "🎧", category: "B2C · ELECTRONICS", title: "Wireless audio accessory", description: "A sample electronics listing layout.", accent: "blue" },
  { id: "home", icon: "🏡", category: "B2C · HOME", title: "Home storage essentials", description: "A sample home and living listing layout.", accent: "violet" },
  { id: "maker", icon: "🧶", category: "C2C · HOMEMADE", title: "Community handmade gift", description: "A sample community-maker listing layout.", accent: "gold" },
];

function ProductCard({ product }: { product: DemoProduct }) {
  const [price, setPrice] = useState("");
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
        <span className="vloop-product-category">{product.category}</span>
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
        <a className="vloop-product-action" href="#smartpad">Open SmartPad calculator <span>↗</span></a>
      </div>
    </article>
  );
}

export function VloopMarketplaceProducts() {
  return (
    <section className="vloop-products-section" aria-labelledby="vloop-products-title">
      <div className="section-heading">
        <div><div className="eyebrow">MARKETPLACE · PRODUCT CARD SYSTEM</div>
          <h2 id="vloop-products-title">Discover everyday picks</h2>
          <p>Sample product cards with a SmartPoints estimate powered by the shared VLOOP calculation engine.</p>
        </div>
        <span className="demo-pill">Illustrative demo catalogue</span>
      </div>
      <div className="vloop-products-grid">
        {demoProducts.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      <p className="vloop-products-disclaimer">Demo catalogue only. These are not live products or merchant offers. No seller, stock, market price, checkout or transaction is connected. SmartPoints shown are estimates only; eligible purchases require verification.</p>
    </section>
  );
}
