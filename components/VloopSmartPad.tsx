"use client";

import { useEffect, useMemo, useState } from "react";
import { calculateVloopValue, type CalculationMode, type InputType } from "../lib/vloopMath";

const money = (value: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(value);
type ManualAllocation = { code: string; points: number };

export function VloopSmartPad() {
  const [mode, setMode] = useState<CalculationMode>("PURCHASE");
  const [inputType, setInputType] = useState<InputType>("CASH");
  const [value, setValue] = useState("4000");
  const [padMode, setPadMode] = useState<"AUTO" | "MANUAL">("AUTO");
  const [batch, setBatch] = useState<ManualAllocation[]>([]);
  const [manual, setManual] = useState("");
  const [manualPoints, setManualPoints] = useState("1");
  const [manualCodes, setManualCodes] = useState<ManualAllocation[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [voiceActive, setVoiceActive] = useState(false);
  const [benefitUnits, setBenefitUnits] = useState("1");
  const [benefitCalculated, setBenefitCalculated] = useState(false);
  const [autoEditStatus, setAutoEditStatus] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const transferredAmount = params.get("smartpadAmount");
    if (transferredAmount !== null) {
      const parsedAmount = Number(transferredAmount);
      if (Number.isFinite(parsedAmount) && parsedAmount > 0) {
        setMode("PURCHASE");
        setInputType("CASH");
        setValue(String(parsedAmount));
        setBatch([]);
        setManualCodes([]);
        params.delete("smartpadAmount");
        const remainingQuery = params.toString();
        window.history.replaceState(null, "", `${window.location.pathname}${remainingQuery ? `?${remainingQuery}` : ""}${window.location.hash}`);
      }
    }
  }, []);

  const numericValue = Math.max(0, Number(value) || 0);
  const result = useMemo(() => calculateVloopValue(numericValue, mode, inputType), [numericValue, mode, inputType]);
  const activeAllocations = padMode === "AUTO" ? batch : manualCodes;
  const allocatedPoints = activeAllocations.reduce((sum, item) => sum + item.points, 0);
  const remainingPoints = Math.max(0, result.points - allocatedPoints);
  const selectedPoints = Math.max(0, Math.floor(Number(manualPoints) || 0));
  const editingPoints = editingIndex === null ? 0 : (activeAllocations[editingIndex]?.points || 0);
  const availableForCurrent = remainingPoints + editingPoints;
  const duplicateCode = activeAllocations.some((item, index) => item.code === manual && index !== editingIndex);
  const printItems = activeAllocations;
  const parsedBenefitUnits = /^\d+$/.test(benefitUnits) ? BigInt(benefitUnits) : BigInt(0);
  const formatBigMoney = (amount: bigint) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount);
  const printPoints = printItems.reduce((sum, item) => sum + item.points, 0);
  const canGenerate = result.smartCodeUnits > 0;

  function speak(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) { setVoiceActive(false); return; }
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    setVoiceActive(true);
  }

  function generateBatch() {
    const pool = Array.from({ length: 1000 }, (_, index) => String(index).padStart(3, "0"));
    for (let index = pool.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(Math.random() * (index + 1));
      [pool[index], pool[swap]] = [pool[swap], pool[index]];
    }
    const generated = pool.slice(0, Math.min(result.smartCodeUnits, 1000)).map(code => ({ code, points: 1 }));
    setBatch(generated);
    setEditingIndex(null); setManual(""); setManualPoints("1");
    if (generated.length) speak(`Demo batch generated: ${generated.length} local codes. Not issued or verified.`);
  }

  function changeMode(next: CalculationMode) {
    setMode(next); setBatch([]); setManualCodes([]);
    setValue(next === "PURCHASE" ? "4000" : "100");
  }

  function changeInputType(next: InputType) {
    setInputType(next); setBatch([]); setManualCodes([]);
    setValue(next === "CASH" ? (mode === "PURCHASE" ? "4000" : "100") : "100");
  }

  function addManual() {
    if (manual.length !== 3 || duplicateCode || selectedPoints < 1 || selectedPoints > availableForCurrent) return;
    const setter = padMode === "AUTO" ? setBatch : setManualCodes;
    if (editingIndex !== null) {
      setter(items => items.map((item, index) => index === editingIndex ? { code: manual, points: selectedPoints } : item));
      setEditingIndex(null);
    } else if (padMode === "MANUAL") {
      setManualCodes(items => [...items, { code: manual, points: selectedPoints }]);
    }
    setManual(""); setManualPoints("1");
  }

  function editManual(index: number) {
    const item = activeAllocations[index];
    if (!item) return;
    setEditingIndex(index); setManual(item.code); setManualPoints(String(item.points));
    if (padMode === "AUTO") setAutoEditStatus("");
  }

  function saveAutoEdit() {
    if (editingIndex === null || !batch[editingIndex]) return;
    if (manual.length !== 3 || duplicateCode || selectedPoints < 1 || selectedPoints > result.points) {
      setAutoEditStatus("Enter a unique 3-digit code and a point amount within the total available points.");
      return;
    }
    const oldPoints = batch[editingIndex].points;
    const updated = batch.map((item, index) => index === editingIndex ? { code: manual, points: selectedPoints } : { ...item });
    let overage = updated.reduce((sum, item) => sum + item.points, 0) - result.points;
    for (let index = updated.length - 1; index >= 0 && overage > 0; index -= 1) {
      if (index === editingIndex) continue;
      const take = Math.min(updated[index].points, overage);
      updated[index].points -= take;
      overage -= take;
    }
    if (overage > 0) {
      setAutoEditStatus("Not enough points are available to rebalance this change.");
      return;
    }
    const rebalanced = updated.filter(item => item.points > 0);
    setBatch(rebalanced);
    setEditingIndex(null); setManual(""); setManualPoints("1");
    setAutoEditStatus("Saved " + manual + " at " + selectedPoints + " points. " + Math.max(0, selectedPoints - oldPoints) + " additional point(s) rebalanced from other codes; total allocation remains within " + result.points + " points.");
  }

  function deleteManual(index: number) {
    const setter = padMode === "AUTO" ? setBatch : setManualCodes;
    setter(items => items.filter((_, itemIndex) => itemIndex !== index));
    if (editingIndex === index) { setEditingIndex(null); setManual(""); setManualPoints("1"); }
    else if (editingIndex !== null && editingIndex > index) setEditingIndex(editingIndex - 1);
  }

  return (
    <section className="smartpad-section section-wrap" id="smartpad">
      <div className="section-heading">
        <div><div className="eyebrow">VCOS™ SMARTCODE WORKSPACE</div><h2>SmartPad calculator</h2>
          <p>Enter an amount, review your points, then choose Auto or Manual.</p></div>
        <span className="demo-pill cyan-pill">Functional demo · Not issued</span>
      </div>
      <div className="smartpad-panel vloop-smartpad-panel">
        <div className="smartpad-intro">
          <div className="smartpad-brand"><span className="smartpad-symbol">⌗</span><div><b>VLOOP SmartPad</b><small>Simple points calculator</small></div></div>
          <div className="calc-switch" role="group" aria-label="Calculation type">
            <button className={mode === "PURCHASE" ? "selected" : ""} onClick={() => changeMode("PURCHASE")}>Purchase / Service</button>
            <button className={mode === "CARE_CLUB" ? "selected care-selected" : ""} onClick={() => changeMode("CARE_CLUB")}>Care Club</button>
          </div>
          <div className="formula-card"><span>{mode === "PURCHASE" ? "PURCHASE / SERVICE RULE" : "CARE CLUB RULE"}</span>
            <strong>{mode === "PURCHASE" ? "₹40 = 1 SmartPoint" : "₹10 = 5 SmartPoints"}</strong>
            <small>{mode === "PURCHASE" ? "Eligible marketplace purchases and services · 1 point = 1 demo code unit" : "Voluntary contribution · separate Social Impact Ledger"}</small>
          </div>
          <label className="amount-label" htmlFor="vloop-core-input">{inputType === "CASH" ? "Enter ₹ amount" : "Enter SmartPoints"}</label>
          <div className="amount-input"><span>{inputType === "CASH" ? "₹" : "✦"}</span>
            <input id="vloop-core-input" type="number" min="0" step={inputType === "CASH" ? "0.01" : "1"} inputMode="decimal" value={value} onChange={event => { setValue(event.target.value); setBatch([]); setManualCodes([]); }} />
          </div>
          <button type="button" className="vloop-input-mode-link" onClick={() => changeInputType(inputType === "CASH" ? "POINTS" : "CASH")}>{inputType === "CASH" ? "Have points already? Enter SmartPoints" : "Switch back to ₹ amount"}</button>
          <div className="points-result"><div><strong>{result.points}</strong><span>estimated SmartPoints</span></div>
            {mode === "PURCHASE" && <div><strong>{result.smartCodeUnits}</strong><span>SmartCode Units</span></div>}</div>
          <div className="vloop-reference-value"><span>Illustrative reference value (non-cash)</span><b>₹{money(result.benefitValueInr)}</b></div>
          <div className="vloop-carry-value">Eligible base: ₹{money(result.cashInr)} · Carry forward: ₹{money(result.carryForwardInr)}</div>
          <small className="demo-disclaimer">Reference value is not cash, wallet balance, investment, discount or guaranteed payout. Demo calculation only; no transaction verification or ledger credit.</small>
        </div>
        <div className="keypad-area">
          <div className="mode-row"><div><b>Choose your mode</b><small>Auto or Manual · your choice</small></div>
            <div className="mode-switch"><button className={padMode === "AUTO" ? "active" : ""} onClick={() => setPadMode("AUTO")}>Auto</button>
              <button className={padMode === "MANUAL" ? "active" : ""} onClick={() => setPadMode("MANUAL")}>Manual</button></div>
          </div>
          {padMode === "AUTO" ? <div className="auto-batch"><div className="batch-orbit">✦</div>
            <div className="batch-count">{batch.length || result.smartCodeUnits}</div>
            <b>{batch.length ? "Unique local demo codes generated" : "SmartCode Units · Batch Preview"}</b>
            <p>{mode === "PURCHASE" ? `${result.smartCodeUnits} units calculated from your amount.` : "Care Club points stay separate and do not create commerce SmartCode Units."}</p>
            <button className="generate-batch-button" disabled={!canGenerate} onClick={generateBatch}>Generate Auto Batch</button>
            {batch.length > 0 && <><div className="batch-status">LOCAL DEMO · {batch.length} CODES · NOT ISSUED</div><div className="manual-points-summary"><span>Allocated points <b>{allocatedPoints}</b></span><span>Remaining points <b>{remainingPoints}</b></span></div>
              <div className="generated-codes" aria-label="Generated demo code list">{batch.map((item, index) => <div className="auto-code-row" key={`${item.code}-${index}`}><span><b>{item.code}</b> · {item.points} pt</span><div><button type="button" onClick={() => editManual(index)}>✏️ Edit</button><button type="button" onClick={() => deleteManual(index)}>🗑️ Delete</button></div></div>)}</div>
              {editingIndex !== null && padMode === "AUTO" && <div className="auto-edit-panel"><label htmlFor="auto-edit-code">Edit 3-digit code</label><input id="auto-edit-code" inputMode="numeric" maxLength={3} value={manual} onChange={event => setManual(event.target.value.replace(/\D/g, "").slice(0,3))}/><label htmlFor="auto-edit-points">Points for this code</label><input id="auto-edit-points" type="number" min="1" step="1" value={manualPoints} onChange={event => setManualPoints(event.target.value)}/><button type="button" disabled={manual.length !== 3 || duplicateCode || selectedPoints < 1 || selectedPoints > result.points} onClick={saveAutoEdit}>Save Auto code changes</button>{autoEditStatus && <small className="auto-edit-status" role="status">{autoEditStatus}</small>}<button type="button" onClick={() => {setEditingIndex(null);setManual("");setManualPoints("1");}}>Cancel</button></div>}
              <button className="read-batch-button" onClick={() => speak(batch.map(item => `${item.code}, ${item.points} points`).join(". "))}>🔊 Read code list aloud</button></>}
            <small>Codes are sampled without duplicates from 000–999 in this browser session only. Not reserved, issued, verified or stored.</small>
          </div> : <div className="manual-pad">
            <div className="manual-points-summary"><span>Total points <b>{result.points}</b></span><span>Remaining points <b>{remainingPoints}</b></span></div>
            <label className="amount-label" htmlFor="manual-points">Points to assign to this code</label>
            <input className="manual-points-input" id="manual-points" type="number" min="1" max={remainingPoints} step="1" value={manualPoints} onChange={event => setManualPoints(event.target.value)} />
            <div className="code-display"><span>3-DIGIT DEMO CODE</span><strong>{manual.padEnd(3, "—")}</strong></div>
            <div className="key-grid">{["1","2","3","4","5","6","7","8","9","C","0","⌫"].map(key =>
              <button key={key} onClick={() => key === "C" ? setManual("") : key === "⌫" ? setManual(old => old.slice(0, -1)) : setManual(old => (old + key).slice(-3))}>{key}</button>)}</div>
            <button className="add-code-button" disabled={manual.length !== 3 || duplicateCode || selectedPoints < 1 || selectedPoints > availableForCurrent} onClick={addManual}>{editingIndex === null ? "Add this code allocation" : "Save code changes"}</button>
            {editingIndex !== null && <button type="button" className="cancel-code-edit" onClick={() => { setEditingIndex(null); setManual(""); setManualPoints("1"); }}>Cancel edit</button>}
            {manualCodes.length > 0 && <div className="manual-list"><b>Local demo split</b>{manualCodes.map((item, index) => <div className="manual-code-row" key={`${item.code}-${index}`}><span>{item.points} points → <b>{item.code}</b></span><div><button type="button" onClick={() => editManual(index)} aria-label={`Edit code ${item.code}`}>✏️ Edit</button><button type="button" onClick={() => deleteManual(index)} aria-label={`Delete code ${item.code}`}>🗑️ Delete</button></div></div>)}<button onClick={() => { setManualCodes([]); setEditingIndex(null); setManual(""); }}>Clear split</button></div>}
            {remainingPoints === 0 && result.points > 0 && <div className="batch-status">All available points allocated in this local preview.</div>}
            <small className="manual-disclaimer">Manual splits are local examples only. No code is issued or recorded.</small>
          </div>}
          <div className="voice-row"><button onClick={() => speak(padMode === "AUTO" ? `${result.points} estimated SmartPoints. ${result.smartCodeUnits} SmartCode units.` : `${remainingPoints} points remaining.`)}>🔊 Voice Pad · Read aloud</button>
            <span>{voiceActive ? "Voice active" : "Device voice support may vary"}</span></div>
        </div>
      </div>
      {printItems.length > 0 && <div className="print-slip-actions"><button type="button" className="print-digital-slip-button" onClick={() => window.print()}>🖨️ Print Slip</button><button type="button" className="print-digital-slip-button save-pdf-button" onClick={() => window.print()}>↓ Save as PDF / Share Receipt</button></div>}
      {printItems.length > 0 && <section className="vloop-print-slip" aria-label="Printable VLOOP digital demo slip"><div className="print-slip-brand">VLOOP AI MART · SMARTPAD</div><h2>Digital Demo Slip</h2><p>DEMO ONLY · NOT AN ISSUED OR VERIFIED RECORD</p><dl><div><dt>Date</dt><dd>{new Date().toLocaleString("en-IN")}</dd></div><div><dt>Calculation</dt><dd>{mode === "PURCHASE" ? "Purchase / Service" : "Care Club"}</dd></div><div><dt>Input amount</dt><dd>{inputType === "CASH" ? `₹${money(numericValue)}` : `${numericValue} SmartPoints`}</dd></div><div><dt>Pad mode</dt><dd>{padMode}</dd></div><div><dt>Estimated points</dt><dd>{result.points}</dd></div><div><dt>Selected Smart Units</dt><dd>{result.smartCodeUnits}</dd></div><div><dt>Reference value (non-cash)</dt><dd>₹{money(result.benefitValueInr)}</dd></div><div><dt>Selected codes</dt><dd>{printItems.length}</dd></div><div><dt>Allocated points</dt><dd>{printPoints}</dd></div></dl><h3>3-digit demo codes</h3><ul>{printItems.map((item, index) => <li key={`${item.code}-${index}`}><b>{item.code}</b><span>{item.points} point{item.points === 1 ? "" : "s"}</span><small>S: ₹{money(item.points * 500)} | R: ₹{money(item.points * 200)} | M: ₹{money(item.points * 100)}</small></li>)}</ul><p className="print-slip-note">This is a locally generated demonstration only. It is not proof of purchase, entitlement, code issuance, eligibility, draw entry or reward.</p></section>}
      <section className="vloop-benefit-estimator"><div className="eyebrow">SMART UNIT BENEFIT ESTIMATOR</div><h3>Estimate by Smart Units</h3><p>Enter a whole-unit quantity. Large values are calculated with integer precision.</p><label htmlFor="benefit-units">Selected Smart Units</label><input id="benefit-units" type="text" inputMode="numeric" value={benefitUnits} onChange={event => {setBenefitUnits(event.target.value.replace(/[^0-9]/g, ""));setBenefitCalculated(false);}}/><button type="button" disabled={parsedBenefitUnits < BigInt(1)} onClick={() => setBenefitCalculated(true)}>Calculate Benefit Reference</button>{benefitCalculated && parsedBenefitUnits > BigInt(0) && <div className="vloop-benefit-results"><div><span>Base purchase equivalent</span><b>₹{formatBigMoney(parsedBenefitUnits * BigInt(40))}</b></div><div><span>Reference value (non-cash)</span><b>₹{formatBigMoney(parsedBenefitUnits * BigInt(2))}</b></div><p>Pattern figures below are inactive historical illustrations only. Multiplication is arithmetic for display, not a benefit, entitlement, return or payout.</p><div><span>Straight reference · ₹500 × units</span><b>₹{formatBigMoney(parsedBenefitUnits * BigInt(500))}</b></div><div><span>Reverse reference · ₹200 × units</span><b>₹{formatBigMoney(parsedBenefitUnits * BigInt(200))}</b></div><div><span>Mix reference · ₹100 × units</span><b>₹{formatBigMoney(parsedBenefitUnits * BigInt(100))}</b></div></div>}</section>
      <details className="vloop-pattern-guide"><summary>View Weekly Pattern Guide</summary><div className="vloop-pattern-grid">
        <div><b>Straight · 123</b><strong>₹500</strong><small>Illustrative reference only</small></div>
        <div><b>Reverse · 321</b><strong>₹200</strong><small>Illustrative reference only</small></div>
        <div><b>Mix · 132 / 231 / 213 / 312</b><strong>₹100</strong><small>Illustrative reference only</small></div>
      </div><p>Inactive concept reference only. No draw, selection, cash benefit, payout or guaranteed reward is active.</p></details>
    </section>
  );
}
