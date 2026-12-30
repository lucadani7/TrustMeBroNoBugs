"use client";

import clsx from "clsx";
import { useAnimate, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { useDemo } from "@/components/demo/demo-provider";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { useToast } from "@/components/ui/toast";
import { pickRandom, randomBetween, type Kpi } from "@/lib/fake-data";
import { formatKpi } from "@/lib/format";

type Glitch =
  | { kind: "text"; text: string }
  | { kind: "drop"; factor: number };

const LOOSE_SHADOW = "0 10px 28px rgba(11, 31, 51, 0.22)";
const TAPED_SHADOW = "0 0 0 rgba(11, 31, 51, 0)";
/** The only growth rate the client has ever been shown. */
const CLIENT_GROWTH = 24;

function createGlitch(): Glitch | null {
  const roll = Math.random();
  // Sometimes it behaves, so nobody can reproduce the bug report.
  if (roll < 0.15) return null;
  if (roll < 0.4) return { kind: "drop", factor: randomBetween(0.05, 0.4) };
  return { kind: "text", text: pickRandom(["NaN", "[object Object]", "undefined"]) };
}

export function KpiCard({ kpi }: { kpi: Kpi }) {
  const { isClientWatching } = useDemo();
  const [glitch, setGlitch] = useState<Glitch | null>(null);
  const [scope, animate] = useAnimate<HTMLButtonElement>();
  const isFalling = useRef(false);
  const reduceMotion = useReducedMotion();
  const showToast = useToast();

  const isUptime = kpi.id === "uptime";
  const dropFactor = glitch?.kind === "drop" ? glitch.factor : null;
  const value = kpi.value * (dropFactor ?? 1);

  let change = kpi.change;
  if (dropFactor !== null) change = (dropFactor - 1) * 100;
  else if (isClientWatching && !isUptime) change = CLIENT_GROWTH;
  const isUp = change >= 0;

  const { format } = kpi;
  const formatValue = useCallback((next: number) => formatKpi(next, format), [format]);

  function startGlitch() {
    if (!isClientWatching) setGlitch(createGlitch());
  }

  async function fallOff() {
    if (isClientWatching || isFalling.current) return;
    isFalling.current = true;

    if (!reduceMotion) {
      const card = scope.current;
      await animate(
        card,
        { rotate: 9, boxShadow: LOOSE_SHADOW },
        { type: "spring", stiffness: 180, damping: 6 },
      );
      if (!card.isConnected) return;
      await animate(card, { y: 420, rotate: 24, opacity: 0 }, { duration: 0.5, ease: "easeIn" });
      if (!card.isConnected) return;
      await animate(card, { y: -24, rotate: 0 }, { duration: 0, delay: 0.7 });
      if (!card.isConnected) return;
      await animate(card, { y: 0, opacity: 1, boxShadow: TAPED_SHADOW }, { duration: 0.35 });
      if (!card.isConnected) return;
    }
    showToast(`The ${kpi.label} card came loose. We applied more tape.`);
    isFalling.current = false;
  }

  return (
    <div className="relative bg-surface">
      {/* What was behind the card all along. */}
      {!isClientWatching && (
        <p
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center text-sm text-muted"
        >
          {"// TODO: real metric"}
        </p>
      )}
      <button
        ref={scope}
        type="button"
        onClick={fallOff}
        onMouseEnter={startGlitch}
        onMouseLeave={() => setGlitch(null)}
        onFocus={startGlitch}
        onBlur={() => setGlitch(null)}
        className="relative z-10 block h-32 w-full origin-top-left bg-canvas p-5 text-left"
      >
        <span className="block text-sm text-muted">
          {isClientWatching ? (kpi.clientLabel ?? kpi.label) : kpi.label}
        </span>
        <span className="mt-1.5 block text-3xl font-semibold tracking-tight tabular-nums">
          {glitch?.kind === "text" ? (
            glitch.text
          ) : (
            <AnimatedNumber value={value} format={formatValue} />
          )}
        </span>
        <span
          className={clsx(
            "mt-1.5 flex items-center gap-1 text-sm",
            isUp ? "text-good" : "text-bad",
          )}
        >
          {isUp ? (
            <ArrowUpRight className="size-4" aria-hidden="true" />
          ) : (
            <ArrowDownRight className="size-4" aria-hidden="true" />
          )}
          <span className="tabular-nums">
            {isUp ? "+" : ""}
            {isClientWatching && !isUptime ? change : change.toFixed(isUptime ? 2 : 1)}%
          </span>
          <span className="text-muted">vs last month</span>
        </span>
      </button>
    </div>
  );
}
