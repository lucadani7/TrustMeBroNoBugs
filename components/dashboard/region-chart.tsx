"use client";

import { useState } from "react";
import { DecayingText } from "@/components/demo/decay";
import { useDemo } from "@/components/demo/demo-provider";
import { Card } from "@/components/ui/card";
import { useFakeApi } from "@/hooks/use-fake-api";
import { CHART_EXCUSES, CLIENT_SOURCE, generateRegions } from "@/lib/fake-data";
import { formatInteger } from "@/lib/format";
import { ChartTooltip } from "./chart-tooltip";

export function RegionChart() {
  const regions = useFakeApi(generateRegions, 1000);
  const { isClientWatching } = useDemo();
  const [activeRegion, setActiveRegion] = useState<string | null>(null);
  const [excuseIndex, setExcuseIndex] = useState(1);
  const max = regions ? Math.max(...regions.map(({ signups }) => signups)) : 1;

  return (
    <Card title="Sign-ups by region" description="Last 30 days">
      {!regions && <div className="h-60 rounded bg-surface" />}
      <ul className="space-y-1">
        {regions?.map(({ region, clientName, signups }) => {
          const name = isClientWatching ? (clientName ?? region) : region;
          return (
            <li key={region} className="relative">
              <button
                type="button"
                onMouseEnter={() => setActiveRegion(region)}
                onMouseLeave={() => setActiveRegion(null)}
                onFocus={() => setActiveRegion(region)}
                onBlur={() => setActiveRegion(null)}
                onClick={() => setExcuseIndex((index) => (index + 1) % CHART_EXCUSES.length)}
                className="block w-full py-1.5 text-left text-sm"
              >
                <span className="flex justify-between">
                  <span>{name}</span>
                  <span className="text-muted tabular-nums">
                    <DecayingText from={3} broken="NaN">
                      {formatInteger(signups)}
                    </DecayingText>
                  </span>
                </span>
                <span
                  className="mt-1.5 block h-2 rounded-r bg-accent"
                  style={{ width: `${(signups / max) * 100}%` }}
                />
              </button>
              {activeRegion === region && (
                <div className="absolute inset-x-0 bottom-full h-0 [&>div]:top-auto [&>div]:bottom-0">
                  <ChartTooltip
                    x={50}
                    source={isClientWatching ? CLIENT_SOURCE : CHART_EXCUSES[excuseIndex]}
                  >
                    <p>
                      {name}: {formatInteger(signups)} sign-ups
                    </p>
                  </ChartTooltip>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
