"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { TR_PAYROLL } from "@/data/fiscal";

type Bracket = { min: number; max: number; rate: number };
type PayrollData = typeof TR_PAYROLL;

function computeTax(grossYearly: number, brackets: Bracket[]): number {
  let tax = 0;
  let taxed = 0;
  for (const bracket of brackets) {
    const top = Math.min(grossYearly, bracket.max);
    if (top <= taxed) break;
    tax += (top - taxed) * bracket.rate;
    taxed = top;
  }
  return tax;
}

function cleanNumber(value: string): number {
  const n = value.trim().replace(",", ".");
  return Number(n);
}

export default function SalaryCalculator() {
  const [gross, setGross] = useState("");
  const [payroll, setPayroll] = useState<PayrollData>(TR_PAYROLL);
  const t = useTranslations("comp.salaryCalculator");
  const locale = useLocale();

  useEffect(() => {
    let active = true;
    fetch("/api/fiscal")
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (active && data?.trPayroll?.brackets) setPayroll(data.trPayroll);
      })
      .catch(() => {
        // Keep the bundled configuration as fallback.
      });
    return () => {
      active = false;
    };
  }, []);

  const currency = useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        style: "currency",
        currency: "TRY",
        maximumFractionDigits: 0,
      }),
    [locale]
  );

  const result = useMemo<{
    grossMonthly: number;
    sggk: number;
    unemployment: number;
    tax: number;
    stamp: number;
    netMonthly: number;
    netYearly: number;
  } | null>(() => {
    const grossMonthly = cleanNumber(gross);
    if (!Number.isFinite(grossMonthly) || grossMonthly <= 0) return null;

    const { sgkEmployee, unemployment: unemploymentRate, stampTax, kidAllowance } = payroll.rates;
    const sggk = grossMonthly * sgkEmployee;
    const unemployment = grossMonthly * unemploymentRate;
    const taxableMonthly = grossMonthly - sggk - unemployment - kidAllowance;
    const tax = computeTax(Math.max(taxableMonthly * 12, 0), payroll.brackets) / 12;
    const stamp = grossMonthly * stampTax;
    const netMonthly = grossMonthly - sggk - unemployment - tax - stamp;
    return {
      grossMonthly,
      sggk,
      unemployment,
      tax,
      stamp,
      netMonthly,
      netYearly: netMonthly * 12,
    };
  }, [gross, payroll]);

  const tiles = [
    { key: "netMonthly", label: t("netMonthly"), value: result ? currency.format(result.netMonthly) : "-" },
    { key: "monthlyTax", label: t("monthlyTax"), value: result ? currency.format(result.tax) : "-" },
    { key: "sggkShare", label: t("sggkShare"), value: result ? currency.format(result.sggk) : "-" },
    { key: "netYearly", label: t("netYearly"), value: result ? currency.format(result.netYearly) : "-" },
  ];

  return (
    <div>
      <div>
        <label htmlFor="sal-gross" className="block text-sm font-medium text-text">
          {t("grossLabel")}
        </label>
        <input
          id="sal-gross"
          type="text"
          inputMode="decimal"
          value={gross}
          onChange={(event) => setGross(event.target.value)}
          placeholder={t("grossPlaceholder")}
          className="mt-2 w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        {t("note", { year: payroll.year })}
      </p>

      {result ? (
        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((tile) => (
            <div key={tile.key} className="rounded-lg border border-border bg-bg px-3 py-3 text-center">
              <div className="text-xl font-semibold tabular-nums tracking-tight text-text">
                {tile.value}
              </div>
              <div className="mt-1 text-xs text-muted">{tile.label}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-lg border border-dashed border-border bg-bg px-5 py-6 text-center">
          <p className="text-sm text-muted">{t("emptyState")}</p>
        </div>
      )}
    </div>
  );
}
