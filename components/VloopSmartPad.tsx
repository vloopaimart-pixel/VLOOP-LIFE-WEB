"use client";

import { useMemo, useState } from "react";
import { calculateVloopValue, type CalculationMode, type InputType } from "../lib/vloopMath";

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(value);

export function VloopSmartPad() {
  const [mode, setMode] = useState<CalculationMode>("PURCHASE");
  const [inputType, setInputType] = useState<InputType>("CASH");
  const [value, setValue] = useState("4000");
  const [padMode, setPadMode] = useState<"AUTO" | "MANUAL">("AUTO");
  const [batch, setBatch] = useState<string[]>([]);
  const [manual, setManual] = useState("");
  const [manualCodes, setManualCodes] = useState<string[]>([]);
  const [voiceActive, setVoiceActive] = useState(false);

  const numericValue = Math.max(0, Number(value) || 0);
  const result = useMemo(
    () => calculateVloopValue(numericValue, mode, inputType),
    [numericValue, mode, inputType]
  );
  const canGenerate = result.smartCodeUnits > 0;

  function speak(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceActive(false);
      return;
    }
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
    const generated = pool.slice(0, Math.min(result.smartCodeUnits, 1000));
    setBatch(generated);
    if (generated.length) speak(`Demo batch generated: ${generated.length} local codes. Not issued or verified.`);
  }

  function changeMode(next: CalculationMode) {
    setMode(next);
    setBatch([]);
    setValue(next === "PURCHASE" ? "4000" : "100");
  }

  function changeInputType(next: InputType) {
    setInputType(next);
    setBatch([]);
    setValue(next === "CASH" ? (mode === "PURCHASE" ? "4000" : "100") : "100");
  }

  function addManual() {
    if (manual.length === 3) {
      setManualCodes((items) => [...items, manual]);
      setManual("");
    }
  }

  return (
    <section className="smartpad-section section-wrap" id="smartpad">
      <div className="section-heading">
        <div><div className="eyebrow">VCOS™ SMARTCODE WORKSPACE</div><h2>SmartPad calculator</h2>
          <p>One calculation engine for Purchase and the separate Care Club ledger.</p></div>
        <span className="demo-pill cyan-pill">Functional demo · Not issued</span>
      </div>
      <div className="smartpad-panel vloop-smartpad-panel">
        <div className="smartpad-intro">
          <div className="smartpad-brand"><span className="smartpad-symbol">⌗</span><div><b>VLOOP SmartPad</b><small>Shared VLOOP calculation engine</small></div></div>
          <div className="calc-switch" role="group" aria-label="Calculation mode">
            <button className={mode === "PURCHASE" ? "selected" : ""} onClick={() => changeMode("PURCHASE")}>Purchase</button>
            <button className={mode === "CARE_CLUB" ? "selected care-selected" : ""} onClick={() => changeMode("CARE_CLUB")}>Care Club</button>
          </div>
          <div className="calc-switch vloop-input-switch" role="group" aria-label="Input type">
            <button className={inputType === "CASH" ? "selected" : ""} onClick={() => changeInputType("CASH")}>Enter ₹ Cash</button>
            <button className={inputType === "POINTS" ? "selected" : ""} onClick={() => changeInputType("POINTS")}>Enter SmartPoints</button>
          </div>
          <div className="formula-card"><span>{mode === "PURCHASE" ? "PURCHASE RULE" : "CARE CLUB RULE"}</span>
            <strong>{mode === "PURCHASE" ? "₹40 = 1 SmartPoint" : "₹10 = 5 SmartPoints"}</strong>
            <small>{mode === "PURCHASE" ? "Eligible marketplace purchases · 1 point = 1 SmartCode Unit" : "Voluntary contribution · separate Social Impact Ledger"}</small>
          </div>
          <label className="amount-label" htmlFor="vloop-core-input">{inputType === "CASH" ? "Enter amount (INR)" : "Enter SmartPoints"}</label>
          <div className="amount-input"><span>{inputType === "CASH" ? "₹" : "✦"}</span>
            <input id="vloop-core-input" type="number" min="0" step={inputType === "CASH" ? "0.01" : "1"} inputMode="decimal"
              value={value} onChange={(event) => { setValue(event.target.value); setBatch([]); }} />
          </div>
          <div className="points-result"><div><strong>{result.points}</strong><span>estimated SmartPoints</span></div>
            {mode === "PURCHASE" && <div><strong>{result.smartCodeUnits}</strong><span>SmartCode Units</span></div>}</div>
          <div className="vloop-reference-value"><span>Illustrative reference value (non-cash)</span><b>₹{money(result.benefitValueInr)}</b></div>
          <div className="vloop-carry-value">Eligible base: ₹{money(result.cashInr)} · Carry forward: ₹{money(result.carryForwardInr)}</div>
          <small className="demo-disclaimer">Reference value is not cash, a wallet balance, investment, discount or guaranteed payout. Demo calculation only; no transaction verification or ledger credit.</small>
        </div>
        <div className="keypad-area">
          <div className="mode-row"><div><b>SmartCode Pad</b><small>1 Purchase SmartPoint = 1 SmartCode Unit</small></div>
            <div className="mode-switch"><button className={padMode === "AUTO" ? "active" : ""} onClick={() => setPadMode("AUTO")}>Auto Mode</button>
              <button className={padMode === "MANUAL" ? "active" : ""} onClick={() => setPadMode("MANUAL")}>Manual Mode</button></div>
          </div>
          {padMode === "AUTO" ? <div className="auto-batch"><div className="batch-orbit">✦</div>
            <div className="batch-count">{batch.length || result.smartCodeUnits}</div>
            <b>{batch.length ? "Unique local demo codes generated" : "SmartCode Units · Batch Preview"}</b>
            <p>{mode === "PURCHASE" ? `${result.smartCodeUnits} units calculated from the entered value.` : "Care Club points stay separate and do not create commerce SmartCode Units."}</p>
            <button className="generate-batch-button" disabled={!canGenerate} onClick={generateBatch}>Generate Auto Batch</button>
            {batch.length > 0 && <><div className="batch-status">LOCAL DEMO · {batch.length} UNIQUE CODES · NOT ISSUED</div>
              <div className="generated-codes" aria-label="Generated demo code list">{batch.map((code) => <span key={code}>{code}</span>)}</div>
              <button className="read-batch-button" onClick={() => speak(batch.join(", "))}>🔊 Read code list aloud</button></>}
            <small>Codes are sampled without duplicates from 000–999 in this browser session only. Not reserved, issued, verified or stored.</small>
          </div> : <div className="manual-pad">
            <div className="code-display"><span>3-DIGIT LOCAL CODE</span><strong>{manual.padEnd(3, "—")}</strong></div>
            <div className="key-grid">{["1","2","3","4","5","6","7","8","9","C","0","⌫"].map((key) =>
              <button key={key} onClick={() => key === "C" ? setManual("") : key === "⌫" ? setManual((old) => old.slice(0, -1)) : setManual((old) => (old + key).slice(-3))}>{key}</button>)}</div>
            <button className="add-code-button" disabled={manual.length !== 3} onClick={addManual}>Add Code</button>
            {manualCodes.length > 0 && <div className="manual-list"><b>Local demo entries</b><span>{manualCodes.join(" · ")}</span><button onClick={() => setManualCodes([])}>Clear list</button></div>}
          </div>}
          <div className="voice-row"><button onClick={() => speak(padMode === "AUTO" ? `${result.points} estimated SmartPoints. ${result.smartCodeUnits} SmartCode units.` : "Manual SmartCode keypad ready.")}>🔊 Voice Pad · Read aloud</button>
            <span>{voiceActive ? "Voice active" : "Device voice support may vary"}</span></div>
        </div>
      </div>
    </section>
  );
}
