/**
 * Historical programme pattern supplied for planning only.
 * Keep inactive and out of customer-facing UI until legal/product approval.
 */
export const WEEKLY_BENEFIT_PATTERN = Object.freeze([
  { pattern: "Straight", codes: ["123"], indicativeAmountInr: 500 },
  { pattern: "Reverse", codes: ["321"], indicativeAmountInr: 200 },
  { pattern: "Mix", codes: ["132", "231", "213", "312"], indicativeAmountInr: 100 },
] as const);

export const WEEKLY_BENEFIT_PATTERN_STATUS =
  "INACTIVE — NOT APPROVED FOR CUSTOMER DISPLAY, CAMPAIGN, DRAW OR PAYOUT";
