"use client";

import React from "react";
import { VloopLogo } from "./VloopLogo";

export type VloopLanguage = "EN" | "ML" | "HI" | "AR";

interface VloopHeaderProps {
  language: VloopLanguage;
  onLanguageChange: (language: VloopLanguage) => void;
  onHelpClick?: () => void;
  onAdminClick?: () => void;
}

const languageLabels: Record<VloopLanguage, string> = {
  EN: "EN",
  ML: "മലയാളം",
  HI: "हिन्दी",
  AR: "العربية",
};

export function VloopHeader({
  language,
  onLanguageChange,
  onHelpClick,
  onAdminClick,
}: VloopHeaderProps) {
  function changeLanguage(next: VloopLanguage) {
    document.documentElement.lang = next === "ML" ? "ml" : next === "HI" ? "hi" : next === "AR" ? "ar" : "en";
    document.documentElement.dir = next === "AR" ? "rtl" : "ltr";
    onLanguageChange(next);
  }

  return (
    <div className="vloop-global-header">
      <div className="vloop-international-banner">
        <span>INTERNATIONAL PLATFORM</span>
        <span className="banner-divider">·</span>
        <span>POWERED BY VCOS™</span>
        <span className="banner-divider">·</span>
        <span className="vloop-demo-status">DEMO PREVIEW · NO LIVE PAYMENTS</span>
      </div>

      <header className="header vloop-header">
        <a className="brand" href="/" aria-label="VLOOP AI MART home">
          <VloopLogo size={46} />
          <span className="brand-copy">
            <strong>VLOOP <em>AI MART</em></strong>
            <small>Smarter Commerce. Trusted Rewards.</small>
            <small className="brand-location">Kerala, India · Demo Location</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="/#marketplace">Marketplace</a>
          <a href="/#smartpad">SmartPad</a>
          <a href="/#benefits">Weekly Benefits</a>
          <a href="/#care">Care Club</a>
        </nav>

        <div className="header-actions vloop-header-actions">
          <label className="vloop-language-label">
            <span className="sr-only">Select language</span>
            <select
              aria-label="Select language"
              value={language}
              onChange={(event) => changeLanguage(event.target.value as VloopLanguage)}
            >
              {(Object.keys(languageLabels) as VloopLanguage[]).map((code) => (
                <option key={code} value={code}>{languageLabels[code]}</option>
              ))}
            </select>
          </label>
          <button type="button" className="help-button vloop-help-button" onClick={onHelpClick}>
            ✦ How can I help?
          </button>
          <a className="vloop-admin-link" href="/admin" onClick={onAdminClick}>Admin</a>
        </div>
      </header>
    </div>
  );
}
