import { TR_PAYROLL, TR_VAT_RATES, US_TAX } from "@/data/fiscal";

// Server-rendered SEO copy (metadata, FAQs, guides) cannot call a client API.
// Those strings use tokens which are expanded here from the same central
// config that powers /api/fiscal, so the text never drifts from the tool.
function usd(value: number, locale: string): string {
  const formatted = value.toLocaleString(locale === "tr" ? "tr-TR" : "en-US", {
    maximumFractionDigits: 0,
  });
  return locale === "tr" ? `${formatted}$` : `$${formatted}`;
}

export function applyFiscalTokens(text: string, locale: string): string {
  const values: Record<string, string> = {
    "[[usYear]]": String(US_TAX.year),
    "[[trYear]]": String(TR_PAYROLL.year),
    "[[singleDeduction]]": usd(US_TAX.standardDeduction.single, locale),
    "[[jointDeduction]]": usd(US_TAX.standardDeduction.joint, locale),
    "[[headDeduction]]": usd(US_TAX.standardDeduction.head, locale),
    "[[vatRates]]": TR_VAT_RATES.map((rate) => `${rate}%`).join(", "),
  };

  return Object.entries(values).reduce(
    (result, [token, value]) => result.split(token).join(value),
    text
  );
}
