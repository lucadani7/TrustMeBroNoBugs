import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { SettingsPanel } from "@/components/settings/settings-panel";

export const metadata: Metadata = { title: "Settings | TrustMeBro" };

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage preferences for the Client Demo workspace."
      />
      <SettingsPanel />
    </>
  );
}
