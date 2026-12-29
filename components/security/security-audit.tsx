"use client";

import { ShieldAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

const LINE_DELAY_MS = 900;

/** The attackers did everything right. We did not leave them much to work with. */
const ACCESS_LOG = [
  { time: "03:12", event: "New sign-in from Pyongyang" },
  { time: "03:12", event: "Password found in a GitHub comment" },
  { time: "03:14", event: "Searched for the customer database" },
  { time: "03:15", event: "Found fake-data.ts" },
  { time: "03:16", event: "Searched for the crypto wallet. Balance: $0.00" },
  { time: "03:21", event: "Started reading the source code" },
  { time: "03:22", event: "Stopped reading the source code" },
  { time: "03:40", event: "Fixed the login. Tests still fail, there are none" },
  { time: "03:58", event: "Donated $20 and signed out" },
] as const;

export function SecurityAudit({ onClose }: { onClose: () => void }) {
  const [visibleCount, setVisibleCount] = useState(1);
  const logRef = useRef<HTMLOListElement>(null);
  const isComplete = visibleCount === ACCESS_LOG.length;

  useEffect(() => {
    if (isComplete) return;
    const timer = setInterval(() => setVisibleCount((count) => count + 1), LINE_DELAY_MS);
    return () => clearInterval(timer);
  }, [isComplete]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [visibleCount]);

  return (
    <Modal label="Security audit" onClose={onClose} position="top">
      <div className="flex items-center gap-3">
        <ShieldAlert className="size-5 text-bad" aria-hidden="true" />
        <h2 className="text-lg font-semibold">
          {isComplete ? "We were hacked. They felt sorry for us." : "Reviewing last night's access log"}
        </h2>
      </div>

      <ol
        ref={logRef}
        aria-live="polite"
        className="mt-5 h-72 space-y-2.5 overflow-y-auto rounded-md bg-ink p-4 font-mono text-sm text-white"
      >
        {ACCESS_LOG.slice(0, visibleCount).map(({ time, event }) => (
          <li key={event} className="flex gap-4">
            <span className="text-white/60">{time}</span>
            <span>{event}</span>
          </li>
        ))}
      </ol>

      {isComplete && (
        <p className="mt-4 text-sm text-muted">
          They left a note: &quot;We have seen things. Please hire a developer.&quot;
        </p>
      )}
      <div className="mt-6 flex justify-end">
        <Button variant={isComplete ? "primary" : "secondary"} onClick={onClose}>
          {isComplete ? "Thank the hackers" : "Look away"}
        </Button>
      </div>
    </Modal>
  );
}
