// Central, versioned source of truth for time-sensitive figures used by tools.
// API routes read this file; client components fetch the routes and keep a
// copy as an offline fallback. Update the year + figures here only.

export const FISCAL_UPDATED_AT = "2026-11-28";

export type TaxBracket = { threshold: number; rate: number };
export type FilingStatus = "single" | "joint" | "head";

export const US_TAX = {
  year: 2026,
  source: "IRS Rev. Proc. 2025-32",
  standardDeduction: {
    single: 16100,
    joint: 32200,
    head: 24150,
  } satisfies Record<FilingStatus, number>,
  brackets: {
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
  } satisfies Record<FilingStatus, TaxBracket[]>,
};

export const TR_PAYROLL = {
  year: 2026,
  source: "SGK / Gelir Vergisi tarifesi",
  rates: {
    sgkEmployee: 0.14,
    unemployment: 0.01,
    stampTax: 0.00759,
    kidAllowance: 0,
  },
  brackets: [
    { min: 0, max: 158000, rate: 0.15 },
    { min: 158000, max: 330000, rate: 0.2 },
    { min: 330000, max: 1200000, rate: 0.27 },
    { min: 1200000, max: 4300000, rate: 0.35 },
    { min: 4300000, max: Number.MAX_SAFE_INTEGER, rate: 0.4 },
  ],
};

export const TR_VAT_RATES = [1, 8, 10, 18, 20];

// CPI-U annual averages (1982-84 = 100), US Bureau of Labor Statistics.
// Serve as the offline baseline; /api/cpi attempts a live refresh for newer years.
export const CPI_BASELINE: Record<number, number> = {
  1970: 38.8, 1971: 40.5, 1972: 41.8, 1973: 44.4, 1974: 49.3, 1975: 53.8,
  1976: 56.9, 1977: 60.6, 1978: 65.2, 1979: 72.6, 1980: 82.4, 1981: 90.9,
  1982: 96.5, 1983: 99.6, 1984: 103.9, 1985: 107.6, 1986: 109.6, 1987: 113.6,
  1988: 118.3, 1989: 124.0, 1990: 130.7, 1991: 136.2, 1992: 140.3, 1993: 144.5,
  1994: 148.2, 1995: 152.4, 1996: 156.9, 1997: 160.5, 1998: 163.0, 1999: 166.6,
  2000: 172.2, 2001: 177.1, 2002: 179.9, 2003: 184.0, 2004: 188.9, 2005: 195.3,
  2006: 201.6, 2007: 207.3, 2008: 215.3, 2009: 214.5, 2010: 218.1, 2011: 224.9,
  2012: 229.6, 2013: 233.0, 2014: 236.7, 2015: 237.0, 2016: 240.0, 2017: 245.1,
  2018: 251.1, 2019: 255.7, 2020: 258.8, 2021: 271.0, 2022: 292.7, 2023: 304.7,
  2024: 313.3, 2025: 322.0,
};
