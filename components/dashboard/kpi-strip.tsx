"use client";

import { useEffect, useState } from "react";
import { Tape, Tilt } from "@/components/demo/decay";
import { useDemo } from "@/components/demo/demo-provider";
import { driftKpi, generateKpis, type Kpi } from "@/lib/fake-data";
import { KpiCard } from "./kpi-card";

const LATENCY_MS = 500;
const REAL_TIME_INTERVAL_MS = 4000;

/** Every card has its own way of letting go. */
const DAMAGE = [
  { tiltFrom: 4, degrees: -2.2, tapeFrom: 4 },
  { tiltFrom: 1, degrees: 1.8, tapeFrom: 3 },
  { tiltFrom: 5, degrees: 3, tapeFrom: 5 },
  { tiltFrom: 3, degrees: -1.6, tapeFrom: 5 },
] as const;

export function KpiStrip() {
  const [kpis, setKpis] = useState<Kpi[] | null>(null);
  const { isClientWatching } = useDemo();

  useEffect(() => {
    const timer = setTimeout(() => setKpis(generateKpis()), LATENCY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // "Real-time streaming infrastructure"
    const timer = setInterval(
      () =>
        setKpis(
          (current) => current?.map((kpi) => driftKpi(kpi, isClientWatching)) ?? null,
        ),
      REAL_TIME_INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, [isClientWatching]);

  return (
    <section
      aria-label="Key metrics"
      className="relative z-10 grid min-h-32 gap-px border-y border-line bg-line sm:grid-cols-2 xl:grid-cols-4"
    >
      {kpis
        ? kpis.map((kpi, index) => {
            const { tiltFrom, degrees, tapeFrom } = DAMAGE[index];
            return (
              <Tilt key={kpi.id} from={tiltFrom} degrees={degrees}>
                <Tape from={tapeFrom} degrees={degrees * -3} className="-top-3.5 right-6 w-24" />
                {/* The key drops any glitch or fall in progress when the client looks. */}
                <KpiCard key={String(isClientWatching)} kpi={kpi} />
              </Tilt>
            );
          })
        : Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="h-32 bg-canvas p-5">
              <div className="h-4 w-24 rounded bg-surface" />
              <div className="mt-4 h-8 w-36 rounded bg-surface" />
            </div>
          ))}
    </section>
  );
}
