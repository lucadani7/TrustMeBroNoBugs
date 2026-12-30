"use client";

import type { ReactNode } from "react";
import { useDemo } from "./demo-provider";

interface ClientTextProps {
  /** What it says while the client is watching. */
  client: string;
  children: ReactNode;
}

export function ClientText({ client, children }: ClientTextProps) {
  const { isClientWatching } = useDemo();
  return isClientWatching ? client : children;
}
