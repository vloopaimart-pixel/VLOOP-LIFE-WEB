"use client";

import { useMemo, useState } from "react";

type ModuleKey = "All" | "B2C Everyday" | "C2C Homemade" | "Local Services" | "B2B" | "Care Club";
type CategoryItem = { name: string; module: Exclude<ModuleKey, "All">; icon: string; description: string };

const modules: ModuleKey[] = ["All", "B2C Everyday", "C2C Homemade", "Local Services", "B2B", "Care Club"];
const categoryItems: CategoryItem[] = [
  { name: "Groceries", module: "B2C Everyday", icon: "🥬", description: "Daily essentials and pantry products" },
  { name: "Pharmacy & Wellness", module: "B2C Everyday", icon: "🩺", description: "Health and wellness products from eligible partners" },
  { name: "Apparel & Fashion", module: "B2C Everyday", icon: "👕", description: "Clothing, footwear and accessories" },
  { name: "Electronics", module: "B2C Everyday", icon: "🎧", description: "Consumer electronics and accessories" },
  { name: "Home Essentials", module: "B2C Everyday", icon: "🏠", description: "Kitchen, home and daily-use essentials" },
  { name: "Agriculture & Fresh Produce", module: "B2C Everyday", icon: "🌾", description: "Farm produce and agricultural essentials" },
  { name: "Digital Products", module: "B2C Everyday", icon: "💻", description: "Eligible digital goods and services" },
  { name: "Homemade Food", module: "C2C Homemade", icon: "🍲", description: "Home-prepared food and local specialities" },
  { name: "Handicrafts", module: "C2C Homemade", icon: "🧶", description: "Handmade crafts and artisan products" },
  { name: "Pre-owned Goods", module: "C2C Homemade", icon: "♻️", description: "Pre-owned items from community sellers" },
  { name: "Kudumbashree", module: "C2C Homemade", icon: "🤝", description: "Community enterprise and neighbourhood products" },
  { name: "Local Farmers", module: "C2C Homemade", icon: "👩‍🌾", description: "Direct offerings from local growers" },
  { name: "Local Makers", module: "C2C Homemade", icon: "🧵", description: "Products made by independent local creators" },
  { name: "Electrician", module: "Local Services", icon: "💡", description: "Electrical installation and repair services" },
  { name: "Plumber", module: "Local Services", icon: "🚰", description: "Plumbing, fittings and maintenance" },
  { name: "Carpenter", module: "Local Services", icon: "🪚", description: "Woodwork, furniture and fitting services" },
  { name: "Mechanic & Auto Spares", module: "Local Services", icon: "🛠️", description: "Vehicle maintenance and spare parts" },
  { name: "Taxi & Mobility", module: "Local Services", icon: "🚕", description: "Taxi, local mobility and transport services" },
  { name: "Home Nursing & Elder Care", module: "Local Services", icon: "🧑‍⚕️", description: "Home assistance and care-provider discovery" },
  { name: "Salon & Beauty", module: "Local Services", icon: "💇", description: "Personal grooming and beauty services" },
  { name: "Home Repair & Maintenance", module: "Local Services", icon: "🔧", description: "Cleaning, repair and home maintenance" },
  { name: "Tutor & Professional Services", module: "Local Services", icon: "📚", description: "Tutoring and professional service discovery" },
  { name: "Wholesale", module: "B2B", icon: "📦", description: "Bulk buying and wholesale supply" },
  { name: "Local Shops", module: "B2B", icon: "🏪", description: "Local retail and merchant network" },
  { name: "MSME Suppliers", module: "B2B", icon: "🏭", description: "Small-business and MSME supply partners" },
  { name: "Distributors", module: "B2B", icon: "🚚", description: "Distributor and channel partner network" },
  { name: "Import & Export", module: "B2B", icon: "🌐", description: "Cross-border trade discovery and enquiries" },
  { name: "Community Support", module: "Care Club", icon: "💚", description: "Community-led support initiatives" },
  { name: "Elder Assistance", module: "Care Club", icon: "🫶", description: "Voluntary assistance for older community members" },
  { name: "Education Support", module: "Care Club", icon: "🎓", description: "Community education and learning support" },
  { name: "Emergency & Medical Support", module: "Care Club", icon: "❤️‍🩹", description: "Community emergency and medical assistance" }
];

const clampAmount = (raw: string) => {
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
};

export default function HomePage() {
  const [module, setModule] = useState<ModuleKey>("All");
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("EN");
  const [calculatorType, setCalculatorType] = useState<"Purchase" | "Care Club">("Purchase");
  const [amount, setAmount] = useState("4000");
  const [padMode, setPadMode] = useState<"Auto" | "Manual">("Auto");
  const [manualCode, setManualCode] = useState("");
  const [manualCodes, setManualCodes] = useState<string[]>([]);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const visibleCategories = useMemo(() => categoryItems.filter((item) => {
    const matchesModule = module === "All" || item.module === module;
    const q = search.trim().toLowerCase();
    return matchesModule && (!q || (item.name + " " + item.description + " " + item.module).toLowerCase().includes(q));
  }), [module, search]);

  const numericAmount = clampAmount(amount);
  const points = calculatorType === "Purchase" ? Math.floor(numericAmount / 40) : Math.floor(numericAmount / 10) * 5;
  const units = calculatorType === "Purchase" ? points : 0;

  function speak(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceEnabled(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "ML" ? "ml-IN" : language === "HI" ? "hi-IN" : language === "AR" ? "ar-SA" : "en-IN";
    window.speechSynthesis.speak(utterance);
    setVoiceEnabled(true);
  }

  function pressDigit(digit: string) {
    setManualCode((current) => (current + digit).slice(-3));
    speak(digit);
  }

  function addManualCode() {
    if (manualCode.length === 3) {
      setManualCodes((current) => [...current, manualCode]);
      setManualCode("");
    }
  }

  return (
    <main className="site-shell">
      <div className="top-strip"><span>VLOOP AI MART · INTERNATIONAL MARKETPLACE</span><span>DEMO PREVIEW · NO LIVE PAYMENTS</span></div>
      <header className="header">
        <a className="brand" href="#" aria-label="VLOOP AI MART home">
          <span className="brand-mark"><span>V</span></span>
          <span className="brand-copy"><strong>VLOOP <em>AI MART</em></strong><small>VLOOP AI International Mart Platform</small><small className="brand-tagline">Smarter Commerce. Trusted Rewards.</small></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#marketplace">Marketplace</a><a href="#smartpad">SmartPad</a><a href="#benefits">Weekly Benefits</a><a href="#care">Care Club</a>
        </nav>
        <div className="header-actions">
          <select aria-label="Select language" value={language} onChange={(event) => setLanguage(event.target.value)}><option value="EN">EN</option><option value="ML">ML</option><option value="HI">HI</option><option value="AR">AR</option></select>
          <button className="help-button" onClick={() => document.getElementById("market-search")?.focus()}>✦ AI Help</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> ONE PLATFORM · GLOBAL COMMERCE</div>
          <h1>Discover more.<br /><span>Shop smarter.</span></h1>
          <p>Explore everyday products, community-made goods, local services and business supplies through one connected marketplace.</p>
          <div className="hero-actions"><a className="primary-button" href="#marketplace">Explore Marketplace <span>→</span></a><a className="secondary-button" href="#smartpad">Open SmartPad</a></div>
          <div className="hero-note">Kerala, India <b>·</b> Demo Location <span>Not a registered office address</span></div>
        </div>
        <div className="hero-visual" aria-label="VLOOP AI MART cosmic marketplace illustration">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="hero-tile tile-main"><span>✦</span><b>VLOOP</b><small>AI MART</small></div>
          <div className="hero-tile tile-small tile-top">🛍️ <small>Commerce</small></div>
          <div className="hero-tile tile-small tile-right">🌐 <small>Global</small></div>
          <div className="hero-tile tile-small tile-bottom">💚 <small>Community</small></div>
        </div>
      </section>

      <section className="trust-row">
        <div><span>01</span><b>Commerce First</b><small>One connected marketplace</small></div>
        <div><span>02</span><b>Rewards Second</b><small>Transparent point rules</small></div>
        <div><span>03</span><b>Community Third</b><small>Care Club separation</small></div>
      </section>

      <section className="market-section section-wrap" id="marketplace">
        <div className="section-heading"><div><div className="eyebrow">EXPLORE THE ECOSYSTEM</div><h2>31 categories. Five connected hubs.</h2><p>Browse the VLOOP marketplace by the way you shop, sell or support your community.</p></div><span className="demo-pill">31 category groups</span></div>
        <div className="search-box"><span>⌕</span><input id="market-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search all 31 categories..." /><kbd>{visibleCategories.length} shown</kbd></div>
        <div className="module-tabs" aria-label="Marketplace hubs">
          {modules.map((item) => <button key={item} className={module === item ? "module-tab active" : "module-tab"} onClick={() => setModule(item)}>{item === "All" ? "All Hubs" : item}<small>{item === "All" ? "31" : categoryItems.filter((category) => category.module === item).length}</small></button>)}
        </div>
        <div className="category-grid">
          {visibleCategories.map((item) => <article className={item.module === "Care Club" ? "category-card care-category" : "category-card"} key={item.name}>
            <div className="category-icon">{item.icon}</div><div className="category-card-content"><span className="category-module">{item.module}</span><h3>{item.name}</h3><p>{item.description}</p></div><span className="category-arrow">↗</span>
          </article>)}
          {visibleCategories.length === 0 && <div className="empty-state">No matching categories. Try another search or hub.</div>}
        </div>
        <p className="catalog-note">Category directory preview. Seller listings, availability, partner verification and market prices will appear when merchant onboarding is connected.</p>
      </section>

      <section className="smartpad-section section-wrap" id="smartpad">
        <div className="section-heading"><div><div className="eyebrow">VCOS™ SMARTCODE WORKSPACE</div><h2>SmartPad calculator</h2><p>Calculate eligible SmartPoints and preview SmartCode unit allocation.</p></div><span className="demo-pill cyan-pill">Auto-capable design · Demo only</span></div>
        <div className="smartpad-panel">
          <div className="smartpad-intro">
            <div className="smartpad-brand"><span className="smartpad-symbol">⌗</span><div><b>VLOOP SmartPad</b><small>Purchase & Community Contribution Calculator</small></div></div>
            <div className="calc-switch" role="group" aria-label="Calculation type">
              <button className={calculatorType === "Purchase" ? "selected" : ""} onClick={() => setCalculatorType("Purchase")}>Purchase</button>
              <button className={calculatorType === "Care Club" ? "selected care-selected" : ""} onClick={() => setCalculatorType("Care Club")}>Care Club</button>
            </div>
            <div className="formula-card">
              <span>{calculatorType === "Purchase" ? "PURCHASE RULE" : "CARE CLUB RULE"}</span>
              <strong>{calculatorType === "Purchase" ? "₹40 = 1 SmartPoint" : "₹10 = 5 SmartPoints"}</strong>
              <small>{calculatorType === "Purchase" ? "Eligible marketplace purchases and services" : "Separate Social Impact Ledger · preview calculation"}</small>
            </div>
            <label className="amount-label" htmlFor="smartpad-amount">Enter amount (INR)</label>
            <div className="amount-input"><span>₹</span><input id="smartpad-amount" inputMode="numeric" value={amount} onChange={(event) => setAmount(event.target.value.replace(/[^0-9]/g, ""))} /></div>
            <div className="points-result"><div><strong>{points}</strong><span>estimated SmartPoints</span></div>{calculatorType === "Purchase" && <div><strong>{units}</strong><span>SmartCode units</span></div>}</div>
            <small className="demo-disclaimer">Illustrative only. No transaction verification, points credit or live ledger connection in this preview.</small>
          </div>
          <div className="keypad-area">
            <div className="mode-row"><div><b>SmartCode Pad</b><small>1 SmartPoint = 1 SmartCode Unit</small></div><div className="mode-switch"><button className={padMode === "Auto" ? "active" : ""} onClick={() => setPadMode("Auto")}>Auto Mode</button><button className={padMode === "Manual" ? "active" : ""} onClick={() => setPadMode("Manual")}>Manual Mode</button></div></div>
            {padMode === "Auto" ? <div className="auto-batch">
              <div className="batch-orbit">✦</div><div className="batch-count">{calculatorType === "Purchase" ? units : 0}</div><b>SmartCode Units · Batch Preview</b><p>{calculatorType === "Purchase" ? points + " units calculated from the entered purchase amount." : "Care Club calculations remain separate and do not issue commerce SmartCode units."}</p>
              <div className="batch-status">DEMO PREVIEW · NOT ISSUED OR VERIFIED</div>
              <small>Actual codes can only be issued after a verified transaction and server-side allocation.</small>
            </div> : <div className="manual-pad">
              <div className="code-display"><span>3-DIGIT CODE</span><strong>{manualCode.padEnd(3, "—")}</strong></div>
              <div className="key-grid">{["1","2","3","4","5","6","7","8","9","C","0","⌫"].map((key) => <button key={key} onClick={() => key === "C" ? setManualCode("") : key === "⌫" ? setManualCode((current) => current.slice(0, -1)) : pressDigit(key)}>{key}</button>)}</div>
              <button className="add-code-button" disabled={manualCode.length !== 3} onClick={addManualCode}>Add Code</button>
              {manualCodes.length > 0 && <div className="manual-list"><b>Local demo entries</b><span>{manualCodes.join(" · ")}</span><button onClick={() => setManualCodes([])}>Clear list</button></div>}
            </div>}
            <div className="voice-row"><button onClick={() => speak(padMode === "Auto" ? points + " estimated SmartPoints. " + units + " SmartCode units. Demo preview only." : "Voice Pad ready. Press a keypad digit to hear it.")}>🔊 Voice Pad · Read aloud</button><span>{voiceEnabled ? "Voice active" : "Device voice support may vary"}</span></div>
          </div>
        </div>
      </section>

      <section className="benefits-section section-wrap" id="benefits">
        <div className="benefit-card">
          <div className="benefit-copy"><div className="eyebrow gold">VLOOP CUSTOMER BENEFIT PROGRAMME</div><h2>Weekly Profit Share<br /><span>to Customers</span></h2><p>No Separate Entry Fee. VLOOP’s proposed weekly customer-benefit programme is intended to share value from eligible company profits under separately published rules.</p><div className="benefit-tags"><span>NO SEPARATE ENTRY FEE</span><span>WEEKLY PROGRAMME CONCEPT</span></div></div>
          <div className="benefit-side"><div className="benefit-icon">✦</div><h3>Next Weekly<br />SmartCode Campaign</h3><p>Programme status, eligibility, distributable amounts and benefit details will be displayed only after the operating model and applicable local requirements are reviewed.</p><span className="status-label">PREVIEW CONCEPT · NOT LIVE</span></div>
        </div>
        <p className="legal-note">This is a concept preview, not a promise of profit share, payout or guaranteed benefit. No campaign entry, selection or payment is active. Internal finance allocations are not displayed here.</p>
      </section>

      <section className="care-section section-wrap" id="care">
        <div className="care-card"><div className="care-symbol">💚</div><div className="care-copy"><div className="eyebrow emerald">COMMUNITY & SOCIAL IMPACT</div><h2>VLOOP Care Club</h2><p>A dedicated community-support hub with its own Social Impact Ledger, kept separate from the Commerce Value Pool and weekly customer-benefit programme.</p><span className="care-rule">₹10 eligible contribution = 5 SmartPoints <small>· preview rule only</small></span></div><span className="separate-label">SEPARATE SOCIAL IMPACT LEDGER</span></div>
      </section>

      <footer className="footer"><div className="footer-brand"><span className="brand-mark"><span>V</span></span><div><b>VLOOP AI MART</b><small>VLOOP AI International Mart Platform</small></div></div><p>Smarter Commerce. Trusted Rewards.</p><small>Kerala, India · Demo Location · Not a registered office address</small><small>Powered by VCOS™</small><div className="footer-bottom">© 2026 VLOOP · Demo preview · No live payments or wallet operations</div></footer>
    </main>
  );
}
