"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { showToast } from "@/lib/toast";

type FilingStatus = "single" | "joint" | "head";

type Bracket = { threshold: number; rate: number };

// IRS Rev. Proc. 2025-32 — tax year 2026
const BRACKETS: Record<FilingStatus, Bracket[]> = {
  single: [
    { threshold: 0, rate: 0.1 },
    { threshold: 12400, rate: 0.12 },
    { threshold: 50400, rate: 0.22 },
    { threshold: 105700, rate: 0.24 },
    { threshold: 201775, rate: 0.32 },
    { threshold: 256225, rate: 0.35 },
    { threshold: 640600, rate: 0.37 },
  ],
  joint: [
    { threshold: 0, rate: 0.1 },
    { threshold: 24800, rate: 0.12 },
    { threshold: 100800, rate: 0.22 },
    { threshold: 211400, rate: 0.24 },
    { threshold: 403550, rate: 0.32 },
    { threshold: 512450, rate: 0.35 },
    { threshold: 768700, rate: 0.37 },
  ],
  head: [
    { threshold: 0, rate: 0.1 },
    { threshold: 17700, rate: 0.12 },
    { threshold: 67450, rate: 0.22 },
    { threshold: 105700, rate: 0.24 },
    { threshold: 201750, rate: 0.32 },
    { threshold: 256200, rate: 0.35 },
    { threshold: 640600, rate: 0.37 },
  ],
};

const STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 16100,
  joint: 32200,
  head: 24150,
};

function money(value: number): string {
  return "$" + value.toLocaleString("en-US", { maximumFractionDigits: 0 });
}

function taxableIsInBracket(taxable: number, index: number, brackets: Bracket[]): boolean {
  const low = brackets[index].threshold;
  const high = index < brackets.length - 1 ? brackets[index + 1].threshold : Infinity;
  return taxable >= low && taxable < high;
}

export default function IncomeTaxCalculator() {
  const [income, setIncome] = useState("75000");
  const [status, setStatus] = useState<FilingStatus>("single");
  const [applyDeduction, setApplyDeduction] = useState(true);
  const [copied, setCopied] = useState(false);
  const t = useTranslations("comp.incomeTaxCalculator");

  const statusLabel =
    status === "single" ? t("statusSingle") : status === "joint" ? t("statusJoint") : t("statusHead");

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      showToast();
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  function clear() {
    setIncome("");
    setStatus("single");
    setApplyDeduction(true);
    setCopied(false);
  }

  const result = useMemo(() => {
    const gross = Number(income.replace(/,/g, ""));
    if (!Number.isFinite(gross) || gross < 0) return null;
    const brackets = BRACKETS[status];
    const taxable = Math.max(gross - (applyDeduction ? STANDARD_DEDUCTION[status] : 0), 0);
    let tax = 0;
    let marginalRate = brackets[0].rate;
    for (let i = brackets.length - 1; i >= 0; i--) {
      if (taxable >= brackets[i].threshold) {
        marginalRate = brackets[i].rate;
        break;
      }
    }
    for (let i = 0; i < brackets.length - 1; i++) {
      const top = brackets[i + 1].threshold;
      if (taxable > brackets[i].threshold) {
        tax += (Math.min(taxable, top) - brackets[i].threshold) * brackets[i].rate;
      }
    }
    const last = brackets[brackets.length - 1].threshold;
    if (taxable > last) tax += (taxable - last) * brackets[brackets.length - 1].rate;
    const effective = taxable > 0 ? tax / taxable : 0;
    return { gross, taxable, tax, effective, marginalRate, brackets };
  }, [income, applyDeduction, status]);

  return (
    <div>
      <div className="max-w-md">
        <label htmlFor="tax-income" className="block text-xs font-medium text-muted">
          {t("incomeLabel")}
        </label>
        <input
          id="tax-income"
          type="text"
          inputMode="numeric"
          value={income}
          onChange={(event) => setIncome(event.target.value)}
          className="mt-1 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        />

        <label htmlFor="tax-status" className="mt-4 block text-xs font-medium text-muted">
          {t("filingStatus")}
        </label>
        <select
          id="tax-status"
          value={status}
          onChange={(event) => setStatus(event.target.value as FilingStatus)}
          className="mt-1 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
        >
          <option value="single">{t("statusSingle")}</option>
          <option value="joint">{t("statusJoint")}</option>
          <option value="head">{t("statusHead")}</option>
        </select>

        <label className="mt-4 flex items-center gap-2 text-sm text-muted">
          <input
            type="checkbox"
            checked={applyDeduction}
            onChange={(event) => setApplyDeduction(event.target.checked)}
            className="h-4 w-4 accent-accent"
          />
          {t("standardDeduction", { amount: money(STANDARD_DEDUCTION[status]) })}
        </label>
      </div>

      {result ? (
        <>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-border bg-surface p-3">
              <p className="text-xs text-muted">{t("taxableIncome")}</p>
              <p className="mt-1 text-lg font-semibold text-text">{money(result.taxable)}</p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-3">
              <p className="text-xs text-muted">{t("federalTax")}</p>
              <p className="mt-1 text-lg font-semibold text-accent">{money(result.tax)}</p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-3">
              <p className="text-xs text-muted">{t("effectiveRate")}</p>
              <p className="mt-1 text-lg font-semibold text-text">
                {(result.effective * 100).toFixed(1)}%
              </p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-3">
              <p className="text-xs text-muted">{t("marginalRate")}</p>
              <p className="mt-1 text-lg font-semibold text-text">
                {(result.marginalRate * 100).toFixed(0)}%
              </p>
            </div>
          </div>

          <h3 className="mt-8 text-sm font-semibold text-text">
            {t("bracketTableTitle", { status: statusLabel })}
          </h3>
          <div className="mt-3 overflow-hidden rounded-lg border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-2 text-xs text-muted">
                <tr>
                  <th className="px-3 py-2 font-medium">{t("rateCol")}</th>
                  <th className="px-3 py-2 font-medium">{t("incomeRangeCol")}</th>
                </tr>
              </thead>
              <tbody>
                {result.brackets.map((bracket, index) => {
                  const next =
                    index < result.brackets.length - 1
                      ? result.brackets[index + 1].threshold
                      : null;
                  const active =
                    bracket.rate === result.marginalRate &&
                    taxableIsInBracket(result.taxable, index, result.brackets);
                  return (
                    <tr
                      key={bracket.threshold}
                      className={`border-t border-border bg-surface ${
                        active ? "bg-accent/10" : ""
                      }`}
                    >
                      <td className="px-3 py-1.5 tabular-nums text-text">
                        {(bracket.rate * 100).toFixed(0)}%
                      </td>
                      <td className="px-3 py-1.5 tabular-nums text-muted">
                        {next
                          ? `${money(bracket.threshold)} - ${money(next)}`
                          : `${money(bracket.threshold)}+`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <p className="mt-6 text-sm text-muted">{t("invalid")}</p>
      )}

      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => copy(result ? money(result.tax) : "")}
          disabled={!result}
          className="rounded-lg border border-border bg-surface px-4 py-1.5 text-sm font-medium text-muted transition-colors hover:border-strong hover:text-text disabled:opacity-50"
        >
          {copied ? t("copied") : t("copy")}
        </button>
        <button
          type="button"
          onClick={clear}
          disabled={!income}
          className="rounded-lg border border-border bg-surface px-4 py-1.5 text-sm font-medium text-muted transition-colors hover:border-strong hover:text-text disabled:opacity-50"
        >
          {t("clear")}
        </button>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">{t("tip")}</p>
    </div>
  );
}
