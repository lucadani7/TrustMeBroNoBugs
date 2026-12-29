import type { ReactNode } from "react";

interface ChartTooltipProps {
  /** Horizontal position inside the chart, in percent. */
  x: number;
  source: string;
  children: ReactNode;
}

export function ChartTooltip({ x, source, children }: ChartTooltipProps) {
  return (
    <div
      className="pointer-events-none absolute top-0 z-10 w-max max-w-56 rounded-md bg-ink px-3 py-2.5 text-sm text-white"
      // Slides from left-aligned to right-aligned, so it never leaves the chart.
      style={{ left: `${x}%`, transform: `translateX(-${x}%)` }}
    >
      {children}
      <p className="mt-1.5 border-t border-white/20 pt-1.5 text-white/80">{source}</p>
    </div>
  );
}
