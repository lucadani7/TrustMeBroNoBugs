"use client";

import { useState } from "react";
import { useDemo } from "@/components/demo/demo-provider";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function ActiveSessions() {
  const { isClientWatching } = useDemo();
  const [isRevoked, setIsRevoked] = useState(false);
  const showToast = useToast();

  function revoke() {
    setIsRevoked(true);
    showToast("Access revoked. Nobody left on the team understands the codebase.", "error");
  }

  return (
    <section className="mt-10">
      <h2 className="font-semibold">Active sessions</h2>
      <p className="mt-0.5 text-sm text-muted">Devices signed in to this workspace.</p>
      <ul className="mt-4 divide-y divide-line border-y border-line text-sm">
        <li className="py-4">
          <p className="font-medium">This device</p>
          <p className="mt-0.5 text-muted">Active now</p>
        </li>
        {!isClientWatching && !isRevoked && (
          <li className="flex flex-wrap items-center justify-between gap-4 py-4">
            <div>
              <p className="font-medium">Senior Remote Developer, Pyongyang</p>
              <p className="mt-0.5 text-muted">
                Active for 412 days. Author of 94% of our commits.
              </p>
            </div>
            <Button variant="secondary" onClick={revoke}>
              Revoke access
            </Button>
          </li>
        )}
      </ul>
    </section>
  );
}
