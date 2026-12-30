/**
 * The entire backend.
 * TODO: replace with a real API once someone finds out who owns it.
 */

export type KpiFormat = "currency" | "integer" | "percent";

export interface Kpi {
  id: string;
  label: string;
  /** Used instead of `label` while the client is watching. */
  clientLabel?: string;
  value: number;
  change: number;
  format: KpiFormat;
}

export interface RevenuePoint {
  month: string;
  current: number;
  /** Nobody has last year's numbers for a month that has not happened. */
  previous: number | null;
  isForecast: boolean;
}

export interface RegionSignups {
  region: string;
  /** Used instead of `region` while the client is watching. */
  clientName?: string;
  signups: number;
}

export interface Account {
  name: string;
  plan: string;
  seats: number;
  status: "Active" | "Trial" | "Imaginary";
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

export const CHART_EXCUSES = [
  "Source: Trust me bro",
  "Waiting on backend guy",
  "Smoothed until it looked good",
  "Y-axis approved by marketing",
  "Math.random() had a great quarter",
] as const;

export const FORECAST_EXCUSE = "Source: the pitch deck";

/** What every tooltip says while the client is watching. */
export const CLIENT_SOURCE = "Source: Data warehouse";

export const ACCOUNTS: readonly Account[] = [
  { name: "Acme Corporation", plan: "Enterprise", seats: 1200, status: "Active" },
  { name: "Globex Industries", plan: "Enterprise", seats: 840, status: "Active" },
  { name: "Test Company 2 (final)", plan: "Business", seats: 69, status: "Trial" },
  { name: "asdf Holdings", plan: "Business", seats: 42, status: "Active" },
  { name: "The PM's Cousin LLC", plan: "Free forever", seats: 1, status: "Imaginary" },
];

/** Same accounts, after a quick call with sales. */
export const CLIENT_ACCOUNTS: readonly Account[] = [
  { name: "Acme Corporation", plan: "Enterprise", seats: 1200, status: "Active" },
  { name: "Globex Industries", plan: "Enterprise", seats: 840, status: "Active" },
  { name: "Meridian Logistics", plan: "Enterprise", seats: 615, status: "Active" },
  { name: "Harborview Health", plan: "Business", seats: 420, status: "Active" },
  { name: "Lumen & Vale Retail", plan: "Business", seats: 310, status: "Active" },
];

export function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

export function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function generateKpis(): Kpi[] {
  return [
    {
      id: "revenue",
      label: "Revenue",
      value: randomBetween(1_100_000, 2_400_000),
      change: randomBetween(8, 24),
      format: "currency",
    },
    {
      id: "active-users",
      label: "Active users",
      value: randomBetween(48_000, 96_000),
      change: randomBetween(4, 18),
      format: "integer",
    },
    {
      id: "uptime",
      label: "Uptime",
      value: randomBetween(99.9, 99.99),
      change: randomBetween(0.01, 0.09),
      format: "percent",
    },
    {
      id: "conversion",
      label: "Trial conversion",
      // The model is Math.random(). It has never been wrong twice in the same way.
      clientLabel: "AI-predicted conversion",
      value: randomBetween(22, 38),
      change: randomBetween(1, 6),
      format: "percent",
    },
  ];
}

/** Moves a KPI a little. Mostly up, because the client is watching. */
export function driftKpi(kpi: Kpi, onlyUp = false): Kpi {
  if (kpi.id === "uptime") {
    return { ...kpi, value: randomBetween(99.9, 99.99) };
  }
  const drift = randomBetween(onlyUp ? 0.001 : -0.02, 0.025);
  return {
    ...kpi,
    value: kpi.value * (1 + drift),
    change: kpi.change + drift * 100,
  };
}

export function generateRevenue(): RevenuePoint[] {
  let current = randomBetween(60, 75);
  let previous = randomBetween(45, 55);
  const actual = MONTHS.map((month) => {
    const point: RevenuePoint = { month, current, previous, isForecast: false };
    current += randomBetween(-4, 17);
    previous += randomBetween(-4, 8);
    return point;
  });
  // Conservative estimate, according to the person selling it.
  const forecast = MONTHS.slice(0, 3).map((month) => {
    current *= randomBetween(1.18, 1.3);
    return { month, current, previous: null, isForecast: true };
  });
  return [...actual, ...forecast];
}

export function generateRegions(): RegionSignups[] {
  const regions: Pick<RegionSignups, "region" | "clientName">[] = [
    { region: "North America" },
    { region: "Europe" },
    { region: "Asia Pacific" },
    { region: "Latin America" },
    { region: "localhost", clientName: "Middle East" },
  ];
  return regions
    .map((region) => ({ ...region, signups: Math.round(randomBetween(900, 8_600)) }))
    .sort((a, b) => b.signups - a.signups);
}
