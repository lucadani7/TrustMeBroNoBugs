"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";

const MAX_ANGLE = 48;

const KPIS = [
  { label: "Revenue", value: "$1.8M" },
  { label: "Active users", value: "92,159" },
  { label: "Uptime", value: "99.99%" },
];

/**
 * A film-set dashboard. Seen from the front it is a finished product.
 * Seen from anywhere else it is a board propped up with two planks.
 */
export function DemoFacade() {
  const rotateY = useSpring(0, { stiffness: 70, damping: 14 });
  const reduceMotion = useReducedMotion();

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const fromCenter = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    rotateY.set(fromCenter * MAX_ANGLE);
  }

  return (
    <aside
      onPointerMove={handlePointerMove}
      onPointerLeave={() => rotateY.set(0)}
      className="hidden flex-col justify-center overflow-hidden bg-accent px-14 py-12 text-white lg:flex"
    >
      <div aria-hidden="true" className="mx-auto w-full max-w-xl perspective-[1400px]">
        <motion.div style={{ rotateY }} className="relative transform-3d">
          <Plank side="left" />
          <Plank side="right" />
          <div className="relative rounded-lg bg-canvas p-6 text-ink">
            <p className="font-semibold">Overview</p>
            <dl className="mt-4 grid grid-cols-3 border-y border-line">
              {KPIS.map(({ label, value }) => (
                <div key={label} className="py-3.5">
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="mt-0.5 text-xl font-semibold tracking-tight">{value}</dd>
                </div>
              ))}
            </dl>
            <svg viewBox="0 0 400 150" className="mt-5 w-full" fill="none">
              {[1, 50, 100, 149].map((y) => (
                <path key={y} d={`M0 ${y}H400`} className="stroke-line" />
              ))}
              <path
                d="M0 128 40 118 80 122 120 101 160 92 200 95 240 72 280 60 320 63 360 34 400 18V149H0Z"
                className="fill-accent/10"
              />
              <path
                d="M0 128 40 118 80 122 120 101 160 92 200 95 240 72 280 60 320 63 360 34 400 18"
                className="stroke-accent"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </motion.div>
      </div>

      <p className="mx-auto mt-16 w-full max-w-xl text-4xl text-balance leading-tight font-semibold tracking-tight">
        See your business from every angle.
      </p>
    </aside>
  );
}

/** Edge-on at 0 degrees, so it is invisible until someone looks from the side. */
function Plank({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 220 300"
      preserveAspectRatio="none"
      className="absolute top-[12%] h-[88%] w-[220px]"
      style={
        side === "left"
          ? { left: 10, transformOrigin: "left", transform: "rotateY(90deg)" }
          : { right: 10, transformOrigin: "right", transform: "rotateY(-90deg)" }
      }
    >
      <path d="M0 0 220 286V300H200L0 40Z" fill="#c9975a" />
      <path d="M0 286H220V300H0Z" fill="#a87942" />
      <path d="M0 150 104 143 114 156 0 164Z" fill="#a87942" />
    </svg>
  );
}
