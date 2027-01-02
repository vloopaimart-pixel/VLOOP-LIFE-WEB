"use client";

import { useMemo, useState } from "react";
import { VloopHeader } from "../components/VloopHeader";
import { VloopLogo } from "../components/VloopLogo";
import { VloopSmartPad } from "../components/VloopSmartPad";
import { VloopMarketplaceProducts } from "../components/VloopMarketplaceProducts";

type Hub = { name: string; icon: string; description: string; categories: string[]; rule: string };
const hubs: Hub[] = [
  { name: "B2C Everyday", icon: "🛍️", description: "Everyday products and essentials", categories: ["Groceries", "Pharmacy & Wellness", "Apparel & Fashion", "Electronics", "Home Essentials", "Agriculture & Fresh Produce", "Digital Products"], rule: "Eligible purchases: ₹40 = 1 SmartPoint" },
  { name: "C2C Homemade", icon: "🧶", description: "Community-made and pre-owned goods", categories: ["Homemade Food", "Handicrafts", "Pre-owned Goods", "Kudumbashree", "Local Farmers", "Local Makers"], rule: "Eligible purchases: ₹40 = 1 SmartPoint" },
  { name: "Local Services", icon: "🛠️", description: "Trusted local services and support", categories: ["Electrician", "Plumber", "Carpenter", "Mechanic & Auto Spares", "Taxi & Mobility", "Home Nursing & Elder Care", "Salon & Beauty", "Home Repair & Maintenance", "Tutor & Professional Services"], rule: "Eligible purchases: ₹40 = 1 SmartPoint" },
  { name: "B2B", icon: "🏭", description: "Wholesale, suppliers and trade", categories: ["Wholesale", "Local Shops", "MSME Suppliers", "Distributors", "Import & Export"], rule: "Eligible purchases: ₹40 = 1 SmartPoint" },
  { name: "Care Club", icon: "💚", description: "Voluntary community support", categories: ["Community Support", "Elder Assistance", "Education Support", "Emergency & Medical Support"], rule: "Separate Social Impact Ledger: ₹10 = 5 SmartPoints" },
  { name: "Business Matrix™", icon: "🌐", description: "Careers, skills, partnerships and global trade discovery", categories: ["Career & Skills", "Franchise Discovery", "Partner Network", "Global Trade", "Innovation & Opportunities"], rule: "Discovery hub only · no investment offers or financial returns" }
];
const money = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
const clampAmount = (raw: string) => { const n = Number(raw); return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0; };

export default function HomePage() {
  const [selectedHub, setSelectedHub] = useState<string | null>(null);
  const [language, setLanguage] = useState<"EN" | "ML" | "HI" | "AR">("EN");
  const [calculatorType, setCalculatorType] = useState<"Purchase" | "Care Club">("Purchase");
  const [amount, setAmount] = useState("4000");
  const [padMode, setPadMode] = useState<"Auto" | "Manual">("Auto");
  const [batch, setBatch] = useState<string[]>([]);
  const [manualCode, setManualCode] = useState("");
  const [manualCodes, setManualCodes] = useState<string[]>([]);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const numericAmount = clampAmount(amount);
  const points = calculatorType === "Purchase" ? Math.floor(numericAmount / 40) : Math.floor(numericAmount / 10) * 5;
  const units = calculatorType === "Purchase" ? points : 0;
  const activeHub = useMemo(() => hubs.find(h => h.name === selectedHub), [selectedHub]);

  function speak(message: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) { setVoiceEnabled(false); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = language === "ML" ? "ml-IN" : language === "HI" ? "hi-IN" : language === "AR" ? "ar-SA" : "en-IN";
    window.speechSynthesis.speak(utterance);
    setVoiceEnabled(true);
  }
  function generateBatch() {
    const count = Math.min(Math.max(units, 0), 1000);
    const pool = Array.from({ length: 1000 }, (_, i) => String(i).padStart(3, "0"));
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const generated = pool.slice(0, count);
    setBatch(generated);
    if (generated.length) speak("Demo batch generated. " + generated.length + " unique three digit demo codes, from the range zero zero zero to nine nine nine. These are not issued or verified.");
  }
  function pressDigit(digit: string) { setManualCode(v => (v + digit).slice(-3)); speak(digit); }
  function addManualCode() { if (manualCode.length === 3) { setManualCodes(v => [...v, manualCode]); setManualCode(""); } }

  return <main className="site-shell">
    <VloopHeader
      language={language}
      onLanguageChange={setLanguage}
      onHelpClick={() => document.getElementById("marketplace")?.scrollIntoView({ behavior: "smooth" })}
    />
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="pulse" /> ONE PLATFORM · GLOBAL COMMERCE</div><h1>{language === "ML" ? <>ദൈനംദിനം ഷോപ്പ് ചെയ്യൂ.<br/><span>SmartPoints നേടൂ.</span></> : <>Shop Everyday.<br/><span>Earn SmartPoints.</span></>}</h1><p>{language === "ML" ? "VLOOP (Value Loop): അർഹമായ പർച്ചേസുകൾക്ക് SmartPoints നൽകാനും, നിബന്ധനകൾ പ്രസിദ്ധീകരിച്ച ശേഷം മാത്രം പ്രാബല്യത്തിൽ വരുന്ന നിർദ്ദേശിത ഉപഭോക്തൃ ആനുകൂല്യ പദ്ധതി അവതരിപ്പിക്കാനും രൂപകൽപ്പന ചെയ്ത കൊമേഴ്‌സ് ഇക്കോസിസ്റ്റം." : "VLOOP (Value Loop): A commerce ecosystem designed to recognise eligible purchases with SmartPoints and present a proposed customer-benefit programme, subject to published terms and applicable local review."}</p><div className="hero-actions"><a className="primary-button" href="#marketplace">Explore Marketplace <span>→</span></a><a className="secondary-button" href="#smartpad">Open SmartPad</a></div><div className="hero-note">Kerala, India <b>·</b> Demo Location <span>Not a registered office address</span></div></div><div className="hero-visual" aria-label="VLOOP AI MART cosmic marketplace illustration"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="hero-tile tile-main"><span>✦</span><b>VLOOP</b><small>AI MART</small></div><div className="hero-tile tile-small tile-top">🛍️ <small>Commerce</small></div><div className="hero-tile tile-small tile-right">🌐 <small>Global</small></div><div className="hero-tile tile-small tile-bottom">💚 <small>Community</small></div></div></section>
    <section className="trust-row"><div><span>01</span><b>Commerce First</b><small>One connected marketplace</small></div><div><span>02</span><b>Rewards Second</b><small>Transparent point rules</small></div><div><span>03</span><b>Community Third</b><small>Care Club separation</small></div></section>
    <section className="market-section section-wrap" id="marketplace"><div className="section-heading"><div><div className="eyebrow">EXPLORE THE ECOSYSTEM</div><h2>Six connected marketplace hubs</h2><p>Choose a hub to explore its categories and SmartPoints rule.</p></div><span className="demo-pill">6 main hubs</span></div>
      <div className="hub-grid">{hubs.map(h => <button type="button" key={h.name} onClick={() => setSelectedHub(selectedHub === h.name ? null : h.name)} className={selectedHub === h.name ? "hub-card selected-hub" : h.name === "Care Club" ? "hub-card care-hub" : h.name === "Business Matrix™" ? "hub-card business-matrix-hub" : "hub-card"}><span className="hub-icon">{h.icon}</span><span className="hub-card-copy"><b>{h.name}</b><small>{h.description}</small><em>{h.categories.length} categories</em></span><span className="hub-arrow">↗</span></button>)}</div>
      {activeHub && <div className={activeHub.name === "Care Club" ? "hub-details care-details" : activeHub.name === "Business Matrix™" ? "hub-details business-matrix-details" : "hub-details"}><div><span className="eyebrow">HUB DIRECTORY</span><h3>{activeHub.name}</h3><p>{activeHub.rule}</p></div><div className="hub-category-list">{activeHub.categories.map(c => <span key={c}>{c}</span>)}</div></div>}
      <VloopMarketplaceProducts />
      <div className="offer-policy"><b>Zero Hidden Discounts</b><span>Offer value is converted into SmartPoints, not shown as a direct cash discount. Optional merchant offers may be introduced separately.</span></div>
      <p className="catalog-note">Directory preview only. No live merchant listings, availability or market prices are connected yet. SmartPoints are illustrative until eligible transactions are verified.</p>
    </section>
    <VloopSmartPad />
    <section className="benefits-section section-wrap" id="benefits"><div className="benefit-card"><div className="benefit-copy"><div className="eyebrow gold">VLOOP CUSTOMER BENEFIT PROGRAMME</div><h2>Weekly Profit Share<br/><span>to Customers</span></h2><p>No Separate Entry Fee. A proposed customer-benefit programme, subject to published eligibility, operating rules and applicable local review.</p><div className="benefit-tags"><span>NO SEPARATE ENTRY FEE</span><span>WEEKLY PROGRAMME CONCEPT</span></div></div><div className="benefit-side"><div className="benefit-icon">✦</div><h3>Weekly Customer<br/>Benefit Programme</h3><p>No live campaign, draw, selection or payout is active in this preview.</p><span className="status-label">PREVIEW CONCEPT · NOT LIVE</span></div></div><p className="legal-note">This is not a promise of profit share, payout or guaranteed benefit. No campaign entry, selection or payment is active. Internal finance allocations are not displayed here.</p></section>
    <section className="care-section section-wrap" id="care"><div className="care-card"><div className="care-symbol">💚</div><div className="care-copy"><div className="eyebrow emerald">COMMUNITY & SOCIAL IMPACT</div><h2>VLOOP Care Club</h2><p>A voluntary community-support hub with its own Social Impact Ledger, separate from the Commerce Value Pool and weekly customer-benefit programme.</p><span className="care-rule">₹10 eligible contribution = 5 SmartPoints <small>· preview rule only</small></span></div><span className="separate-label">SEPARATE SOCIAL IMPACT LEDGER</span></div></section>
    <footer className="footer"><div className="footer-brand"><VloopLogo size={36} glow={false} /><div><b>VLOOP AI MART</b><small>INTERNATIONAL PLATFORM</small></div></div><p>Smarter Commerce. Trusted Rewards.</p><div className="footer-trust"><span>Verified Technology Platform*</span><span>No Separate Entry Fee</span><span>Transparent SmartPoints</span><span>Powered by VCOS™</span></div><small>*Platform verification and merchant verification are not yet connected in this demo.</small><small>Kerala, India · Demo Location · Not a registered office address</small><div className="footer-bottom">© 2026 VLOOP · Demo preview · No live payments or wallet operations</div></footer>
  </main>;
}
