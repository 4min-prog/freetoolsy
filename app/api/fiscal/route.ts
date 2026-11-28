import { NextResponse } from "next/server";
import {
  FISCAL_UPDATED_AT,
  TR_PAYROLL,
  TR_VAT_RATES,
  US_TAX,
} from "@/data/fiscal";

export const runtime = "nodejs";

export function GET() {
  return NextResponse.json(
    {
      updatedAt: FISCAL_UPDATED_AT,
      usTax: US_TAX,
      trPayroll: TR_PAYROLL,
      trVatRates: TR_VAT_RATES,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    }
  );
}
