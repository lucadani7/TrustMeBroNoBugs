"use client";

import clsx from "clsx";
import { CircleCheck, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { DecayingText } from "@/components/demo/decay";
import { useDemo } from "@/components/demo/demo-provider";
import { Card } from "@/components/ui/card";

const SERVICES = [
  { name: "API", panic: "Unplugged" },
  { name: "Database", panic: "It's a spreadsheet" },
  { name: "Authentication", panic: "Optional" },
  { name: "Background jobs", panic: "One intern" },
] as const;

export function SystemStatus() {
  const { isClientWatching, blameCount } = useDemo();
  const [isTouched, setIsTouched] = useState(false);
  const isPanicking = isTouched && !isClientWatching;
  const Icon = isPanicking ? TriangleAlert : CircleCheck;

  return (
    <Card
      title={
        <DecayingText from={2} broken="undefined">
          System status
        </DecayingText>
      }
      description={
        blameCount > 0 && !isClientWatching
          ? `Backend blamed ${blameCount} ${blameCount === 1 ? "time" : "times"} today`
          : "Monitored around the clock"
      }
    >
      <div
        role="group"
        aria-label="System status details"
        tabIndex={0}
        onMouseEnter={() => setIsTouched(true)}
        onMouseLeave={() => setIsTouched(false)}
        onFocus={() => setIsTouched(true)}
        onBlur={() => setIsTouched(false)}
      >
        <p
          className={clsx(
            "flex min-h-18 items-center gap-3 rounded-md p-4 text-sm font-medium transition-colors",
            isPanicking ? "bg-bad text-white" : "bg-good/10 text-good",
          )}
        >
          <Icon className="size-5 shrink-0" aria-hidden="true" />
          {isPanicking ? "Restarting... please don't touch anything" : "All Systems Operational"}
        </p>
        <ul className="mt-3 divide-y divide-line text-sm">
          {SERVICES.map(({ name, panic }) => (
            <li key={name} className="flex justify-between py-3">
              <span>{name}</span>
              <span className={isPanicking ? "text-bad" : "text-muted"}>
                {isPanicking ? panic : "Operational"}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
