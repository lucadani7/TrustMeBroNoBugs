import type { KpiFormat } from "./fake-data";

const integer = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatInteger(value: number): string {
  return integer.format(value);
}

export function formatKpi(value: number, format: KpiFormat): string {
  switch (format) {
    case "currency":
      return currency.format(value);
    case "integer":
      return integer.format(value);
    case "percent":
      return `${value.toFixed(2)}%`;
  }
}
