"use client";

import { motion } from "framer-motion";
import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { useDemo } from "@/components/demo/demo-provider";
import { Card } from "@/components/ui/card";
import { useFakeApi } from "@/hooks/use-fake-api";
import {
  CHART_EXCUSES,
  CLIENT_SOURCE,
  FORECAST_EXCUSE,
  generateRevenue,
  type RevenuePoint,
} from "@/lib/fake-data";
import { ChartTooltip } from "./chart-tooltip";

/** From this decay stage on, the last months stop pretending. */
const COLLAPSE_FROM_STAGE = 4;
const COLLAPSED_MONTHS = 4;

interface Coordinate {
  x: number;
  y: number;
}

function toPath(coordinates: Coordinate[]): string {
  return coordinates
    .map(({ x, y }, index) => `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(" ");
}

function formatThousands(value: number): string {
  return value >= 1000 ? `$${(value / 1000).toFixed(2)}M` : `$${value.toFixed(0)}k`;
}

function collapse(points: RevenuePoint[]): RevenuePoint[] {
  const lastActual = points.findLastIndex(({ isForecast }) => !isForecast);
  return points.map((point, index) => {
    const monthsIntoCollapse = index - (lastActual - COLLAPSED_MONTHS);
    if (point.isForecast || monthsIntoCollapse <= 0) return point;
    return { ...point, current: point.current * 0.35 ** monthsIntoCollapse };
  });
}

export function RevenueChart() {
  const data = useFakeApi(generateRevenue, 800);
  const { stage } = useDemo();
  const hasCollapsed = stage >= COLLAPSE_FROM_STAGE;
  const points = data && (hasCollapsed ? collapse(data) : data);
  const total = points
    ?.filter(({ isForecast }) => !isForecast)
    .reduce((sum, { current }) => sum + current, 0);

  return (
    <Card
      title="Revenue"
      description={
        <>
          <span className="font-medium text-ink tabular-nums">
            {total === undefined ? "Loading" : formatThousands(total)}
          </span>{" "}
          booked this year
        </>
      }
      action={
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <li className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-accent" /> This year
          </li>
          <li className="flex items-center gap-2">
            <span className="w-4 border-t-2 border-dashed border-accent" /> Forecast
          </li>
          <li className="flex items-center gap-2">
            <span className="h-0.5 w-4 bg-baseline" /> Last year
          </li>
        </ul>
      }
    >
      {data && points ? (
        // The axis keeps the original scale, so the collapse is easy to enjoy.
        <RevenuePlot points={points} scaleMax={getScaleMax(data)} />
      ) : (
        <div className="h-72 rounded bg-surface" />
      )}
    </Card>
  );
}

function getScaleMax(points: RevenuePoint[]): number {
  const max = Math.max(...points.map(({ current }) => current));
  return Math.ceil(max / 80) * 80;
}

interface RevenuePlotProps {
  points: RevenuePoint[];
  scaleMax: number;
}

function RevenuePlot({ points, scaleMax }: RevenuePlotProps) {
  const { isClientWatching } = useDemo();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [excuseIndex, setExcuseIndex] = useState(0);

  const lastIndex = points.length - 1;
  const lastActual = points.findLastIndex(({ isForecast }) => !isForecast);
  const toX = (index: number) => (index / lastIndex) * 100;
  const toY = (value: number) => 100 - (value / scaleMax) * 100;

  const current = points.map((point, index) => ({ x: toX(index), y: toY(point.current) }));
  const actual = current.slice(0, lastActual + 1);
  const forecast = current.slice(lastActual);
  const previous = points.flatMap((point, index) =>
    point.previous === null ? [] : [{ x: toX(index), y: toY(point.previous) }],
  );
  const areaPath = `${toPath(actual)} L${toX(lastActual).toFixed(2)} 100 L0 100 Z`;

  const active = activeIndex === null ? null : points[activeIndex];
  const markerIndex = activeIndex ?? lastActual;

  function getSource(): string {
    if (isClientWatching) return CLIENT_SOURCE;
    if (active?.isForecast) return FORECAST_EXCUSE;
    return CHART_EXCUSES[excuseIndex];
  }

  function nextExcuse() {
    setExcuseIndex((index) => (index + 1) % CHART_EXCUSES.length);
  }

  function handlePointer(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    setActiveIndex(Math.min(lastIndex, Math.max(0, Math.round(ratio * lastIndex))));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") setActiveIndex(Math.min(lastIndex, markerIndex + 1));
    else if (event.key === "ArrowLeft") setActiveIndex(Math.max(0, markerIndex - 1));
    else if (event.key === "Enter" || event.key === " ") nextExcuse();
    else return;
    event.preventDefault();
  }

  return (
    <div className="flex gap-3 text-xs text-muted tabular-nums">
      <div
        className="flex h-68 -translate-y-2 flex-col justify-between text-right"
        aria-hidden="true"
      >
        {[4, 3, 2, 1, 0].map((tick) => (
          <span key={tick}>{tick === 0 ? "$0" : `$${(scaleMax / 4) * tick}k`}</span>
        ))}
      </div>

      <div className="min-w-0 flex-1 pr-2">
        <div
          role="button"
          tabIndex={0}
          aria-label="Revenue chart. Use the arrow keys to inspect months."
          className="relative h-64 cursor-crosshair touch-pan-y"
          onPointerMove={handlePointer}
          onPointerLeave={() => setActiveIndex(null)}
          onFocus={() => setActiveIndex((index) => index ?? lastActual)}
          onBlur={() => setActiveIndex(null)}
          onClick={nextExcuse}
          onKeyDown={handleKeyDown}
        >
          <div
            className="absolute inset-y-0 right-0 bg-surface"
            style={{ left: `${toX(lastActual)}%` }}
          />
          <div className="absolute inset-0 flex flex-col justify-between" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((line) => (
              <span key={line} className="h-px bg-line" />
            ))}
          </div>

          {/* Revealed left to right, like a number being made up on the spot. */}
          <motion.div
            className="absolute inset-0"
            initial={{ clipPath: "inset(-8px 100% -8px -8px)" }}
            animate={{ clipPath: "inset(-8px -8% -8px -8px)" }}
            transition={{ duration: 1.1, ease: [0.4, 0, 0.1, 1] }}
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="size-full overflow-visible"
              fill="none"
              strokeWidth="2"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <motion.path initial={false} animate={{ d: areaPath }} className="fill-accent/8" />
              <path
                d={toPath(previous)}
                className="stroke-baseline"
                vectorEffect="non-scaling-stroke"
              />
              <motion.path
                initial={false}
                animate={{ d: toPath(forecast) }}
                className="stroke-accent"
                strokeDasharray="5 5"
                vectorEffect="non-scaling-stroke"
              />
              <motion.path
                initial={false}
                animate={{ d: toPath(actual) }}
                className="stroke-accent"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </motion.div>

          {active && (
            <span
              className="absolute inset-y-0 w-px bg-muted/50"
              style={{ left: `${toX(markerIndex)}%` }}
            />
          )}
          <span
            className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-canvas bg-accent"
            style={{ left: `${toX(markerIndex)}%`, top: `${current[markerIndex].y}%` }}
          />
          {active && (
            <ChartTooltip x={toX(markerIndex)} source={getSource()}>
              <p className="font-medium">
                {active.month}
                {active.isForecast && " (forecast)"}
              </p>
              <p>
                {active.isForecast ? "Expected" : "This year"} ${active.current.toFixed(1)}k
              </p>
              {active.previous !== null && (
                <p className="text-white/70">Last year ${active.previous.toFixed(1)}k</p>
              )}
            </ChartTooltip>
          )}
        </div>

        <div className="relative mt-2 h-4" aria-hidden="true">
          {points.map(({ month }, index) => (
            <span
              key={index}
              className={
                index % 2
                  ? "absolute hidden -translate-x-1/2 sm:block"
                  : "absolute -translate-x-1/2"
              }
              style={{ left: `${toX(index)}%` }}
            >
              {month}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
