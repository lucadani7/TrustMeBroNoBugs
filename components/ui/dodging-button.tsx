"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useDemo } from "@/components/demo/demo-provider";
import { buttonStyles, type ButtonVariant } from "./button";
import { useToast } from "./toast";

interface DodgingButtonProps {
  label: string;
  /** Shown when somebody actually catches it (keyboard users always do). */
  caughtMessage: string;
  /** Shown on a normal click, because it behaves while the client is watching. */
  clientMessage: string;
  variant?: ButtonVariant;
}

interface Point {
  x: number;
  y: number;
}

const PANIC_RADIUS = 110;
const ESCAPE_DISTANCE = 190;
const VIEWPORT_MARGIN = 12;
const RETURN_DELAY_MS = 2500;
const HOME: Point = { x: 0, y: 0 };

function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Finds the escape spot closest to "directly away" that stays on screen. */
function findEscape(pointer: Point, center: Point, size: DOMRect): Point {
  const away = Math.atan2(center.y - pointer.y, center.x - pointer.x);
  const marginX = size.width / 2 + VIEWPORT_MARGIN;
  const marginY = size.height / 2 + VIEWPORT_MARGIN;
  let best = center;

  for (let step = 0; step <= 8; step++) {
    for (const side of [1, -1]) {
      const angle = away + (side * step * Math.PI) / 8;
      const spot = {
        x: clamp(
          pointer.x + Math.cos(angle) * ESCAPE_DISTANCE,
          marginX,
          window.innerWidth - marginX,
        ),
        y: clamp(
          pointer.y + Math.sin(angle) * ESCAPE_DISTANCE,
          marginY,
          window.innerHeight - marginY,
        ),
      };
      if (distance(spot, pointer) >= PANIC_RADIUS) return spot;
      if (distance(spot, pointer) > distance(best, pointer)) best = spot;
    }
  }
  return best;
}

export function DodgingButton({
  label,
  caughtMessage,
  clientMessage,
  variant = "secondary",
}: DodgingButtonProps) {
  const homeRef = useRef<HTMLSpanElement>(null);
  const [offset, setOffset] = useState<Point>(HOME);
  const reduceMotion = useReducedMotion();
  const showToast = useToast();
  const { isClientWatching } = useDemo();

  useEffect(() => {
    if (isClientWatching) return;

    // Tracks where the button is heading, not where the spring currently is.
    let target = HOME;
    let pointer: Point = { x: -9999, y: -9999 };
    let returnTimer: ReturnType<typeof setTimeout> | undefined;

    function moveTo(next: Point) {
      target = next;
      setOffset(next);
    }

    function homeCenter(rect: DOMRect): Point {
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }

    function scheduleReturn() {
      clearTimeout(returnTimer);
      returnTimer = setTimeout(() => {
        const rect = homeRef.current?.getBoundingClientRect();
        if (!rect) return;
        if (distance(homeCenter(rect), pointer) > PANIC_RADIUS) moveTo(HOME);
        else scheduleReturn();
      }, RETURN_DELAY_MS);
    }

    function handlePointer(event: PointerEvent) {
      pointer = { x: event.clientX, y: event.clientY };
      const rect = homeRef.current?.getBoundingClientRect();
      if (!rect) return;

      const home = homeCenter(rect);
      const center = { x: home.x + target.x, y: home.y + target.y };
      if (distance(center, pointer) >= PANIC_RADIUS) return;

      const escape = findEscape(pointer, center, rect);
      moveTo({ x: escape.x - home.x, y: escape.y - home.y });
      scheduleReturn();
    }

    window.addEventListener("pointermove", handlePointer);
    window.addEventListener("pointerdown", handlePointer);
    return () => {
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("pointerdown", handlePointer);
      clearTimeout(returnTimer);
      setOffset(HOME);
    };
  }, [isClientWatching]);

  return (
    <span ref={homeRef} className="relative z-30 inline-block">
      <motion.button
        type="button"
        animate={{ x: offset.x, y: offset.y }}
        transition={
          reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28 }
        }
        onClick={() => showToast(isClientWatching ? clientMessage : caughtMessage)}
        className={buttonStyles(variant)}
      >
        {label}
      </motion.button>
    </span>
  );
}
