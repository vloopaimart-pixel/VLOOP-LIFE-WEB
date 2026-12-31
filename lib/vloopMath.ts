export type CalculationMode = "PURCHASE" | "CARE_CLUB";
export type InputType = "CASH" | "POINTS";

export interface VloopCalculation {
  mode: CalculationMode;
  inputType: InputType;
  inputValue: number;
  cashInr: number;
  points: number;
  smartCodeUnits: number;
  benefitValueInr: number;
  carryForwardInr: number;
}

const safeNumber = (value: number) =>
  Number.isFinite(value) && value > 0 ? value : 0;

/** Pure VLOOP V1 calculation rules. No ledger, wallet, payment or issuance side effects. */
export function calculateVloopValue(
  value: number,
  mode: CalculationMode,
  inputType: InputType
): VloopCalculation {
  const inputValue = safeNumber(value);
  let cashInr = 0;
  let points = 0;
  let carryForwardInr = 0;

  if (mode === "PURCHASE") {
    if (inputType === "CASH") {
      cashInr = inputValue;
      points = Math.floor((cashInr + Number.EPSILON) / 40);
      carryForwardInr = Math.round((cashInr - points * 40) * 100) / 100;
    } else {
      points = Math.floor(inputValue);
      cashInr = points * 40;
    }
  } else if (inputType === "CASH") {
    cashInr = inputValue;
    const eligibleTens = Math.floor((cashInr + Number.EPSILON) / 10);
    points = eligibleTens * 5;
    carryForwardInr = Math.round((cashInr - eligibleTens * 10) * 100) / 100;
  } else {
    points = Math.floor(inputValue / 5) * 5;
    cashInr = (points / 5) * 10;
  }

  return {
    mode,
    inputType,
    inputValue,
    cashInr,
    points,
    smartCodeUnits: mode === "PURCHASE" ? points : 0,
    // Illustrative reference only; never a cash, wallet or payout balance.
    benefitValueInr: points * 2,
    carryForwardInr,
  };
}
