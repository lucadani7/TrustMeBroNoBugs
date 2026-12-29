"use client";

import { useEffect, useState } from "react";

/**
 * Looks like data fetching, is setTimeout.
 * Running the generator in an effect also keeps Math.random() out of the
 * server render, so hydration never notices we are lying.
 *
 * `generate` must be a stable reference (declare it at module level).
 */
export function useFakeApi<T>(generate: () => T, latencyMs = 500): T | null {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setData(generate()), latencyMs);
    return () => clearTimeout(timer);
  }, [generate, latencyMs]);

  return data;
}
