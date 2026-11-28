"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { showToast } from "@/lib/toast";
import { CPI_BASELINE } from "@/data/fiscal";

function money(value: number): string {
  return "$" + value.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

const BASE_YEARS = Object.keys(CPI_BASELINE).map(Number).sort((a, b) => a - b);
const BASE_START = String(BASE_YEARS[0]);
const BASE_END = String(BASE_YEARS[BASE_YEARS.length - 1]);

export default function InflationCalculator() {
  const [cpi, setCpi] = useState<Record<number, number>>(CPI_BASELINE);
  const [live, setLive] = useState(false);
  const [amount, setAmount] = useState("1000");
  const [startYear, setStartYear] = useState(BASE_START);
  const [endYear, setEndYear] = useState(BASE_END);
  const [copied, setCopied] = useState(false);
  const t = useTranslations("comp.inflationCalculator");

  useEffect(() => {
    let active = true;
    fetch("/api/cpi")
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!active || !data?.cpi) return;
        setCpi(data.cpi);
        setLive(!!data.live);
        const years = Object.keys(data.cpi).map(Number).sort((a, b) => a - b);
        const latest = String(years[years.length - 1]);
        setEndYear((current) => (current === BASE_END ? latest : current));
      })
      .catch(() => {
        // Keep the bundled baseline as fallback.
      });
    return () => {
      active = false;
    };
  }, []);

  const years = useMemo(() => Object.keys(cpi).map(Number).sort((a, b) => a - b), [cpi]);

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
    const latest = String(years[years.length - 1]);
    setAmount("");
    setStartYear(BASE_START);
    setEndYear(latest);
    setCopied(false);
  }

  const result = useMemo(() => {
    const parsedAmount = Number(amount.replace(",", ""));
    const start = Number(startYear);
    const end = Number(endYear);
    const startCpi = cpi[start];
    const endCpi = cpi[end];
    if (
      !Number.isFinite(parsedAmount) ||
      parsedAmount < 0 ||
      startCpi === undefined ||
      endCpi === undefined
    ) {
      return null;
    }
    return {
      startCpi,
      endCpi,
      adjusted: (parsedAmount * endCpi) / startCpi,
    };
  }, [amount, startYear, endYear, cpi]);

  const latestYear = years[years.length - 1];

  return (
    <div>
      <div className="grid max-w-md gap-4 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <label htmlFor="infl-amount" className="block text-xs font-medium text-muted">
            {t("amountLabel")}
          </label>
          <input
            id="infl-amount"
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="mt-1 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </div>
        <div>
          <label htmlFor="infl-start" className="block text-xs font-medium text-muted">
            {t("startYear")}
          </label>
          <select
            id="infl-start"
            value={startYear}
            onChange={(event) => setStartYear(event.target.value)}
            className="mt-1 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="infl-end" className="block text-xs font-medium text-muted">
            {t("endYear")}
          </label>
          <select
            id="infl-end"
            value={endYear}
            onChange={(event) => setEndYear(event.target.value)}
            className="mt-1 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {result ? (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="text-xs text-muted">{t("adjustedValue")}</p>
            <p className="mt-1 text-lg font-semibold text-accent">{money(result.adjusted)}</p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="text-xs text-muted">{t("cpiChange")}</p>
            <p className="mt-1 text-lg font-semibold text-text">
              {result.startCpi} → {result.endCpi}
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-6 text-sm text-muted">{t("invalid")}</p>
      )}

      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={() => copy(result ? money(result.adjusted) : "")}
          disabled={!result}
          className="rounded-lg border border-border bg-surface px-4 py-1.5 text-sm font-medium text-muted transition-colors hover:border-strong hover:text-text disabled:opacity-50"
        >
          {copied ? t("copied") : t("copy")}
        </button>
        <button
          type="button"
          onClick={clear}
          disabled={amount === "" && startYear === BASE_START && endYear === String(latestYear)}
          className="rounded-lg border border-border bg-surface px-4 py-1.5 text-sm font-medium text-muted transition-colors hover:border-strong hover:text-text disabled:opacity-50"
        >
          {t("clear")}
        </button>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        {t("tip", { year: latestYear, source: live ? t("liveData") : t("cachedData") })}
      </p>
    </div>
  );
}
