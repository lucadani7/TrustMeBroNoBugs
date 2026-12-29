"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect } from "react";

interface AnimatedNumberProps {
  value: number;
  format: (value: number) => string;
}

export function AnimatedNumber({ value, format }: AnimatedNumberProps) {
  const motionValue = useMotionValue(value);
  const text = useTransform(motionValue, format);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: reduceMotion ? 0 : 0.6,
      ease: [0.2, 0.8, 0.2, 1],
    });
    return () => controls.stop();
  }, [motionValue, reduceMotion, value]);

  return <motion.span>{text}</motion.span>;
}
