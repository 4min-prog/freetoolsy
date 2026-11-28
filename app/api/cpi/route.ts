import { NextResponse } from "next/server";
import { CPI_BASELINE } from "@/data/fiscal";

export const runtime = "nodejs";

const BLS_URL =
  "https://api.bls.gov/publicAPI/v2/timeseries/data/CUUR0000SA0?startyear=2024&endyear=2030";

type BlsPoint = {
  year?: string;
  period?: string;
  value?: string;
};

function mergeLive(baseline: Record<number, number>, points: BlsPoint[]) {
  const merged = { ...baseline };
  let added = 0;
  for (const point of points) {
    const year = Number(point.year);
    const value = Number(point.value);
    // BLS uses period M13 for the annual average.
    if (point.period !== "M13") continue;
    if (!Number.isInteger(year) || !Number.isFinite(value) || value <= 0) continue;
    if (merged[year] === value) continue;
    merged[year] = value;
    added += 1;
  }
  return { cpi: merged, added };
}

export async function GET() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);

  try {
    const response = await fetch(BLS_URL, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`bls responded ${response.status}`);

    const payload = await response.json();
    if (payload?.status !== "REQUEST_SUCCEEDED") throw new Error("bls request failed");

    const series = payload?.Results?.series?.[0]?.data;
    if (!Array.isArray(series) || series.length === 0) throw new Error("bls returned no data");

    const { cpi, added } = mergeLive(CPI_BASELINE, series as BlsPoint[]);
    const years = Object.keys(cpi).map(Number).sort((a, b) => a - b);

    return NextResponse.json(
      {
        cpi,
        latestYear: years[years.length - 1],
        live: true,
        refreshed: added,
        source: "US Bureau of Labor Statistics, CPI-U annual averages",
      },
      {
        headers: {
          "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
        },
      }
    );
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown error";
    console.error(`[cpi] live refresh failed, serving baseline: ${reason}`);

    const years = Object.keys(CPI_BASELINE).map(Number).sort((a, b) => a - b);
    return NextResponse.json(
      {
        cpi: CPI_BASELINE,
        latestYear: years[years.length - 1],
        live: false,
        refreshed: 0,
        source: "US Bureau of Labor Statistics, CPI-U annual averages (cached baseline)",
      },
      {
        headers: {
          "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        },
      }
    );
  } finally {
    clearTimeout(timeout);
  }
}
