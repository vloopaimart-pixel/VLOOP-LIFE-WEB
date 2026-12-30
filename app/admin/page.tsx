"use client";

import { useMemo, useState } from "react";

export default function AdminPreviewPage() {
  const [gross, setGross] = useState("10000");
  const [entries, setEntries] = useState("250");
  const [showPreview, setShowPreview] = useState(false);
  const total = Math.max(0, Number(gross) || 0);
  const split = useMemo(() => ({ sixty: total * 0.6, forty: total * 0.4 }), [total]);
  const entryCount = Math.max(0, Math.floor(Number(entries) || 0));
  return <main className="site-shell admin-shell">
    <div className="top-strip"><span>VLOOP AI MART · INTERNAL PREVIEW BOARD</span><span>DEMO ONLY · NOT LIVE</span></div>
    <header className="header"><a className="brand" href="/"><span className="brand-mark"><span>V</span></span><span className="brand-copy"><strong>VLOOP <em>AI MART</em></strong><b className="international-label">INTERNATIONAL PLATFORM</b><small>Weekly Benefit Control Board</small></span></a><nav className="nav-links"><a href="/">← Customer Preview</a></nav></header>
    <section className="section-wrap admin-content">
      <div className="eyebrow">INTERNAL FINANCE PREVIEW · NOT CUSTOMER-FACING</div><h1>Weekly Benefit Control Board</h1><p className="admin-lead">Illustrative controls for internal planning only. No live campaign, entries, draw, allocation, publishing, payment or database connection is active.</p>
      <div className="admin-warning"><b>Access limitation:</b> This route is a preview interface, not protected by authentication or an admin role. Do not enter confidential figures or use it for real operations. Proper server-side authentication and audit logging are required before production use.</div>
      <div className="admin-grid"><article className="admin-panel"><span className="eyebrow">WEEKLY BENEFIT MODEL</span><h2>Internal 60 / 40 tracking</h2><label htmlFor="gross">Illustrative eligible pool (₹)</label><input id="gross" inputMode="numeric" value={gross} onChange={e => {setGross(e.target.value.replace(/[^0-9]/g,""));setShowPreview(false);}}/><div className="ledger-row"><span>60% allocation view</span><b>₹{split.sixty.toLocaleString("en-IN")}</b></div><div className="ledger-row"><span>40% allocation view</span><b>₹{split.forty.toLocaleString("en-IN")}</b></div><small>Planning arithmetic only. This is not an approved accounting rule or a funds ledger.</small></article>
      <article className="admin-panel"><span className="eyebrow">SMARTCODE OVERVIEW</span><h2>Entry count preview</h2><label htmlFor="entries">Illustrative SmartCode entries</label><input id="entries" inputMode="numeric" value={entries} onChange={e => {setEntries(e.target.value.replace(/[^0-9]/g,""));setShowPreview(false);}}/><div className="admin-stat"><b>{entryCount.toLocaleString("en-IN")}</b><span>demo entry count</span></div><small>No user entries or actual SmartCodes are loaded.</small></article></div>
      <article className="admin-panel draw-panel"><span className="eyebrow">WEEKLY SMARTCODE DRAW / BENEFIT</span><h2>Control & result preview</h2><p>Live draw execution and result publishing are intentionally disabled pending legal review, approved programme rules, secure verified entries and an auditable backend.</p><button className="generate-batch-button" onClick={() => setShowPreview(true)}>Create non-random planning summary</button>{showPreview && <div className="admin-summary"><b>Planning summary only</b><span>Pool entered: ₹{total.toLocaleString("en-IN")}</span><span>60% view: ₹{split.sixty.toLocaleString("en-IN")}</span><span>40% view: ₹{split.forty.toLocaleString("en-IN")}</span><span>Illustrative entries: {entryCount}</span><strong>No draw performed · No result selected · Nothing published</strong></div>}</article>
      <p className="legal-note">The 60/40 split is shown only on this internal preview route. It is not displayed on customer pages. Do not activate any lucky-draw or benefit allocation operation until the programme has been reviewed and authorized for the relevant jurisdictions.</p>
    </section>
  </main>;
}
