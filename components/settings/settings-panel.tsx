"use client";

import { useEffect, useState } from "react";
import { useDemo } from "@/components/demo/demo-provider";
import { Button } from "@/components/ui/button";
import { DodgingButton } from "@/components/ui/dodging-button";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { ActiveSessions } from "./active-sessions";
import { DeployCrashScreen } from "./deploy-crash-screen";
import { SettingRow } from "./setting-row";

const BLACKOUT_DURATION_MS = 3000;

type ActiveSetting = "dark-mode" | "fix-bugs" | "deploy" | null;

export function SettingsPanel() {
  const { isClientWatching } = useDemo();
  const [selected, setSelected] = useState<ActiveSetting>(null);
  const showToast = useToast();
  // The mess is not gone while the client watches. It is waiting.
  const active = isClientWatching ? null : selected;

  useEffect(() => {
    if (active !== "dark-mode") return;

    const root = document.documentElement;
    root.classList.add("blackout");
    const timer = setTimeout(() => {
      setSelected(null);
      showToast("Sorry, still fixing contrast.");
    }, BLACKOUT_DURATION_MS);

    return () => {
      clearTimeout(timer);
      root.classList.remove("blackout");
    };
  }, [active, showToast]);

  function choose(setting: ActiveSetting, clientMessage: string) {
    if (isClientWatching) showToast(clientMessage);
    else setSelected(setting);
  }

  function reset() {
    setSelected(null);
  }

  return (
    <div className="max-w-3xl">
      <div className="divide-y divide-line border-y border-line">
        <SettingRow
          title="Dark Mode"
          description="Reduce eye strain with a darker interface."
          checked={active === "dark-mode"}
          onChange={() => choose("dark-mode", "Dark Mode is rolling out to your workspace soon.")}
        />
        <SettingRow
          title={isClientWatching ? "Live Data" : "Mock Data"}
          description={
            isClientWatching
              ? "Stream metrics from your data warehouse."
              : "Show sample data instead of live data."
          }
          checked
          onChange={() =>
            isClientWatching
              ? showToast("Live Data is required on the Enterprise plan.")
              : showToast("Mock Data can't be turned off. It is load-bearing.", "error")
          }
        />
        <SettingRow
          title="Fix All Bugs"
          description="Automatically resolve every known issue."
          checked={active === "fix-bugs"}
          onChange={() => choose("fix-bugs", "No known issues found.")}
        />
        <SettingRow
          title="Deploy to Production"
          description="Publish the current build to all customers."
          checked={active === "deploy"}
          onChange={() => choose("deploy", "Production is already up to date.")}
        />
      </div>

      <ActiveSessions />

      <section className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-semibold">Billing</h2>
          <p className="mt-0.5 text-sm text-muted">
            Not satisfied? Refunds are one click away.
          </p>
        </div>
        <DodgingButton
          label="Request Refund"
          caughtMessage="Refund request received and carefully ignored."
          clientMessage="Thanks. Your account manager will be in touch."
        />
      </section>

      {active === "fix-bugs" && (
        <Modal label="Fix All Bugs" onClose={reset} shaky>
          <h2 className="text-lg font-semibold">Nice try.</h2>
          <p className="mt-2 text-sm text-muted">
            0 bugs fixed. 3 new ones were created while opening this window.
          </p>
          <div className="mt-6 flex justify-end">
            <Button onClick={reset}>Accept the bugs</Button>
          </div>
        </Modal>
      )}
      {active === "deploy" && <DeployCrashScreen onRollback={reset} />}
    </div>
  );
}
