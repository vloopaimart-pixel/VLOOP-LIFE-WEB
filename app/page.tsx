"use client";

import { useMemo, useState } from "react";

type Hub = { name: string; icon: string; description: string; categories: string[]; rule: string };
const hubs: Hub[] = [
  { name: "B2C Everyday", icon: "🛍️", description: "Everyday products and essentials", categories: ["Groceries", "Pharmacy & Wellness", "Apparel & Fashion", "Electronics", "Home Essentials", "Agriculture & Fresh Produce", "Digital Products"], rule: "Eligible purchases: ₹40 = 1 SmartPoint" },
  { name: "C2C Homemade", icon: "🧶", description: "Community-made and pre-owned goods", categories: ["Homemade Food", "Handicrafts", "Pre-owned Goods", "Kudumbashree", "Local Farmers", "Local Makers"], rule: "Eligible purchases: ₹40 = 1 SmartPoint" },
  { name: "Local Services", icon: "🛠️", description: "Trusted local services and support", categories: ["Electrician", "Plumber", "Carpenter", "Mechanic & Auto Spares", "Taxi & Mobility", "Home Nursing & Elder Care", "Salon & Beauty", "Home Repair & Maintenance", "Tutor & Professional Services"], rule: "Eligible purchases: ₹40 = 1 SmartPoint" },
  { name: "B2B", icon: "🏭", description: "Wholesale, suppliers and trade", categories: ["Wholesale", "Local Shops", "MSME Suppliers", "Distributors", "Import & Export"], rule: "Eligible purchases: ₹40 = 1 SmartPoint" },
  { name: "Care Club", icon: "💚", description: "Voluntary community support", categories: ["Community Support", "Elder Assistance", "Education Support", "Emergency & Medical Support"], rule: "Separate Social Impact Ledger: ₹10 = 5 SmartPoints" }
];
const money = (n: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
const clampAmount = (raw: string) => { const n = Number(raw); return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0; };

export default function HomePage() {
  const [selectedHub, setSelectedHub] = useState<string | null>(null);
  const [language, setLanguage] = useState("EN");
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
    <div className="top-strip"><span>VLOOP AI MART · INTERNATIONAL PLATFORM</span><span>DEMO PREVIEW · NO LIVE PAYMENTS</span></div>
    <header className="header">
      <a className="brand" href="#" aria-label="VLOOP AI MART home"><span className="brand-mark"><span>V</span></span><span className="brand-copy"><strong>VLOOP <em>AI MART</em></strong><b className="international-label">INTERNATIONAL PLATFORM</b><small>Smarter Commerce. Trusted Rewards.</small></span></a>
      <nav className="nav-links" aria-label="Main navigation"><a href="#marketplace">Marketplace</a><a href="#smartpad">SmartPad</a><a href="#benefits">Weekly Benefits</a><a href="#care">Care Club</a></nav>
      <div className="header-actions"><select aria-label="Select language" value={language} onChange={e => setLanguage(e.target.value)}><option value="EN">EN</option><option value="ML">ML</option><option value="HI">HI</option><option value="AR">AR</option></select><button className="help-button" onClick={() => document.getElementById("marketplace")?.scrollIntoView({ behavior: "smooth" })}>✦ AI Help</button></div>
    </header>
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="pulse" /> ONE PLATFORM · GLOBAL COMMERCE</div><h1>Discover more.<br/><span>Shop smarter.</span></h1><p>Explore everyday products, community-made goods, local services and business supplies through one connected marketplace.</p><div className="hero-actions"><a className="primary-button" href="#marketplace">Explore Marketplace <span>→</span></a><a className="secondary-button" href="#smartpad">Open SmartPad</a></div><div className="hero-note">Kerala, India <b>·</b> Demo Location <span>Not a registered office address</span></div></div><div className="hero-visual" aria-label="VLOOP AI MART cosmic marketplace illustration"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="hero-tile tile-main"><span>✦</span><b>VLOOP</b><small>AI MART</small></div><div className="hero-tile tile-small tile-top">🛍️ <small>Commerce</small></div><div className="hero-tile tile-small tile-right">🌐 <small>Global</small></div><div className="hero-tile tile-small tile-bottom">💚 <small>Community</small></div></div></section>
    <section className="trust-row"><div><span>01</span><b>Commerce First</b><small>One connected marketplace</small></div><div><span>02</span><b>Rewards Second</b><small>Transparent point rules</small></div><div><span>03</span><b>Community Third</b><small>Care Club separation</small></div></section>
    <section className="market-section section-wrap" id="marketplace"><div className="section-heading"><div><div className="eyebrow">EXPLORE THE ECOSYSTEM</div><h2>Five connected marketplace hubs</h2><p>Choose a hub to explore its categories and SmartPoints rule.</p></div><span className="demo-pill">5 main hubs</span></div>
      <div className="hub-grid">{hubs.map(h => <button type="button" key={h.name} onClick={() => setSelectedHub(selectedHub === h.name ? null : h.name)} className={selectedHub === h.name ? "hub-card selected-hub" : h.name === "Care Club" ? "hub-card care-hub" : "hub-card"}><span className="hub-icon">{h.icon}</span><span className="hub-card-copy"><b>{h.name}</b><small>{h.description}</small><em>{h.categories.length} categories</em></span><span className="hub-arrow">↗</span></button>)}</div>
      {activeHub && <div className={activeHub.name === "Care Club" ? "hub-details care-details" : "hub-details"}><div><span className="eyebrow">HUB DIRECTORY</span><h3>{activeHub.name}</h3><p>{activeHub.rule}</p></div><div className="hub-category-list">{activeHub.categories.map(c => <span key={c}>{c}</span>)}</div></div>}
      <div className="offer-policy"><b>Zero Hidden Discounts</b><span>Offer value is converted into SmartPoints, not shown as a direct cash discount. Optional merchant offers may be introduced separately.</span></div>
      <p className="catalog-note">Directory preview only. No live merchant listings, availability or market prices are connected yet. SmartPoints are illustrative until eligible transactions are verified.</p>
    </section>
    <section className="smartpad-section section-wrap" id="smartpad"><div className="section-heading"><div><div className="eyebrow">VCOS™ SMARTCODE WORKSPACE</div><h2>SmartPad calculator</h2><p>Calculate eligible SmartPoints and generate a local demo code batch.</p></div><span className="demo-pill cyan-pill">Functional demo · Not issued</span></div>
      <div className="smartpad-panel"><div className="smartpad-intro"><div className="smartpad-brand"><span className="smartpad-symbol">⌗</span><div><b>VLOOP SmartPad</b><small>Purchase & Community Contribution Calculator</small></div></div>
        <div className="calc-switch" role="group" aria-label="Calculation type"><button className={calculatorType === "Purchase" ? "selected" : ""} onClick={() => {setCalculatorType("Purchase");setBatch([]);}}>Purchase</button><button className={calculatorType === "Care Club" ? "selected care-selected" : ""} onClick={() => {setCalculatorType("Care Club");setBatch([]);}}>Care Club</button></div>
        <div className="formula-card"><span>{calculatorType === "Purchase" ? "PURCHASE RULE" : "CARE CLUB RULE"}</span><strong>{calculatorType === "Purchase" ? "₹40 = 1 SmartPoint" : "₹10 = 5 SmartPoints"}</strong><small>{calculatorType === "Purchase" ? "Eligible marketplace purchases and services" : "Separate Social Impact Ledger · preview calculation"}</small></div>
        <label className="amount-label" htmlFor="smartpad-amount">Enter amount (INR)</label><div className="amount-input"><span>₹</span><input id="smartpad-amount" inputMode="numeric" value={amount} onChange={e => {setAmount(e.target.value.replace(/[^0-9]/g, ""));setBatch([]);}}/></div>
        <div className="points-result"><div><strong>{points}</strong><span>estimated SmartPoints</span></div>{calculatorType === "Purchase" && <div><strong>{units}</strong><span>SmartCode units</span></div>}</div><small className="demo-disclaimer">Illustrative only. No transaction verification, points credit or live ledger connection.</small></div>
        <div className="keypad-area"><div className="mode-row"><div><b>SmartCode Pad</b><small>1 SmartPoint = 1 SmartCode Unit</small></div><div className="mode-switch"><button className={padMode === "Auto" ? "active" : ""} onClick={() => setPadMode("Auto")}>Auto Mode</button><button className={padMode === "Manual" ? "active" : ""} onClick={() => setPadMode("Manual")}>Manual Mode</button></div></div>
          {padMode === "Auto" ? <div className="auto-batch"><div className="batch-orbit">✦</div><div className="batch-count">{batch.length || (calculatorType === "Purchase" ? units : 0)}</div><b>{batch.length ? "Unique demo codes generated" : "SmartCode Units · Batch Preview"}</b><p>{calculatorType === "Purchase" ? points + " units calculated from the entered purchase amount." : "Care Club points remain separate and do not create commerce SmartCode units."}</p><button className="generate-batch-button" disabled={units < 1} onClick={generateBatch}>Generate Auto Batch</button>{batch.length > 0 && <><div className="batch-status">LOCAL DEMO · {batch.length} UNIQUE CODES · NOT ISSUED</div><div className="generated-codes" aria-label="Generated demo code list">{batch.map((code, i) => <span key={i}>{code}</span>)}</div><button className="read-batch-button" onClick={() => speak("Reading " + batch.length + " demo codes. " + batch.join(", "))}>🔊 Read code list aloud</button></>}<small>Codes are randomly sampled without duplicates from 000–999 in this browser session only. They are not reserved, issued, transaction-verified or stored.</small></div> : <div className="manual-pad"><div className="code-display"><span>3-DIGIT CODE</span><strong>{manualCode.padEnd(3, "—")}</strong></div><div className="key-grid">{["1","2","3","4","5","6","7","8","9","C","0","⌫"].map(key => <button key={key} onClick={() => key === "C" ? setManualCode("") : key === "⌫" ? setManualCode(v => v.slice(0,-1)) : pressDigit(key)}>{key}</button>)}</div><button className="add-code-button" disabled={manualCode.length !== 3} onClick={addManualCode}>Add Code</button>{manualCodes.length > 0 && <div className="manual-list"><b>Local demo entries</b><span>{manualCodes.join(" · ")}</span><button onClick={() => setManualCodes([])}>Clear list</button></div>}</div>}
          <div className="voice-row"><button onClick={() => speak(padMode === "Auto" ? (batch.length ? "Generated batch contains " + batch.length + " demo codes." : points + " estimated SmartPoints and " + units + " SmartCode units. Press Generate Auto Batch to create a demo list.") : "Voice Pad ready. Press a keypad digit to hear it.")}>🔊 Voice Pad · Read aloud</button><span>{voiceEnabled ? "Voice active" : "Device voice support may vary"}</span></div>
        </div></div></section>
    <section className="benefits-section section-wrap" id="benefits"><div className="benefit-card"><div className="benefit-copy"><div className="eyebrow gold">VLOOP CUSTOMER BENEFIT PROGRAMME</div><h2>Weekly Profit Share<br/><span>to Customers</span></h2><p>No Separate Entry Fee. A proposed customer-benefit programme, subject to published eligibility, operating rules and applicable local review.</p><div className="benefit-tags"><span>NO SEPARATE ENTRY FEE</span><span>WEEKLY PROGRAMME CONCEPT</span></div></div><div className="benefit-side"><div className="benefit-icon">✦</div><h3>Weekly Customer<br/>Benefit Programme</h3><p>No live campaign, draw, selection or payout is active in this preview.</p><span className="status-label">PREVIEW CONCEPT · NOT LIVE</span></div></div><p className="legal-note">This is not a promise of profit share, payout or guaranteed benefit. No campaign entry, selection or payment is active. Internal finance allocations are not displayed here.</p></section>
    <section className="care-section section-wrap" id="care"><div className="care-card"><div className="care-symbol">💚</div><div className="care-copy"><div className="eyebrow emerald">COMMUNITY & SOCIAL IMPACT</div><h2>VLOOP Care Club</h2><p>A voluntary community-support hub with its own Social Impact Ledger, separate from the Commerce Value Pool and weekly customer-benefit programme.</p><span className="care-rule">₹10 eligible contribution = 5 SmartPoints <small>· preview rule only</small></span></div><span className="separate-label">SEPARATE SOCIAL IMPACT LEDGER</span></div></section>
    <footer className="footer"><div className="footer-brand"><span className="brand-mark"><span>V</span></span><div><b>VLOOP AI MART</b><small>INTERNATIONAL PLATFORM</small></div></div><p>Smarter Commerce. Trusted Rewards.</p><div className="footer-trust"><span>Verified Technology Platform*</span><span>No Separate Entry Fee</span><span>Transparent SmartPoints</span><span>Powered by VCOS™</span></div><small>*Platform verification and merchant verification are not yet connected in this demo.</small><small>Kerala, India · Demo Location · Not a registered office address</small><div className="footer-bottom">© 2026 VLOOP · Demo preview · No live payments or wallet operations</div></footer>
  </main>;
}
