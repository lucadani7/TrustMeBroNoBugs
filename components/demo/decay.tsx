"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useDemo } from "./demo-provider";

/** How much worse the tilt gets with every further stage. */
const TILT_GROWTH = 0.35;

interface TiltProps {
  /** The decay stage at which the screws come loose. */
  from: number;
  degrees: number;
  className?: string;
  children: ReactNode;
}

export function Tilt({ from, degrees, className, children }: TiltProps) {
  const { stage, isClientWatching } = useDemo();
  const rotate = stage >= from ? degrees * (1 + (stage - from) * TILT_GROWTH) : 0;

  return (
    <motion.div
      className={clsx("relative", className)}
      initial={false}
      animate={{ rotate }}
      transition={
        // No wobble on the way back: the client is already looking.
        isClientWatching ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 7 }
      }
    >
      {children}
    </motion.div>
  );
}

interface TapeProps {
  from: number;
  degrees?: number;
  /** Position and size, for example "-top-3 right-8 w-28". */
  className: string;
}

export function Tape({ from, degrees = 0, className }: TapeProps) {
  const { stage } = useDemo();

  if (stage < from) return null;
  return (
    <motion.span
      aria-hidden="true"
      data-tape
      className={clsx("tape pointer-events-none absolute z-20 h-7", className)}
      initial={{ scale: 1.6, opacity: 0, rotate: degrees }}
      animate={{ scale: 1, opacity: 1, rotate: degrees }}
      transition={{ duration: 0.18, ease: "easeIn" }}
    />
  );
}

interface DecayingTextProps {
  from: number;
  broken: string;
  children: string;
}

export function DecayingText({ from, broken, children }: DecayingTextProps) {
  const { stage } = useDemo();
  return stage >= from ? broken : children;
}
