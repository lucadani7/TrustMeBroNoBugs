import { AccountsTable } from "@/components/dashboard/accounts-table";
import { ExportReportButton } from "@/components/dashboard/export-report-button";
import { KpiStrip } from "@/components/dashboard/kpi-strip";
import { RegionChart } from "@/components/dashboard/region-chart";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { SystemStatus } from "@/components/dashboard/system-status";
import { ClientText } from "@/components/demo/client-text";
import { DecayingText, Tape, Tilt } from "@/components/demo/decay";
import { PageHeader } from "@/components/layout/page-header";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title={
          <ClientText client="AI Overview">
            <DecayingText from={5} broken="Overview_final_v2_REAL">
              Overview
            </DecayingText>
          </ClientText>
        }
        description={
          <ClientText client="Performance across all workspaces, powered by AI.">
            Performance across all workspaces, updated in real time.
          </ClientText>
        }
        actions={<ExportReportButton />}
      />
      <KpiStrip />
      <div className="mt-8 grid gap-6 xl:grid-cols-3">
        <Tilt from={4} degrees={-0.9} className="min-w-0 xl:col-span-2">
          <Tape from={2} degrees={38} className="-right-9 top-3 w-32" />
          <Tape from={4} degrees={-41} className="-left-9 top-3 w-32" />
          <RevenueChart />
        </Tilt>
        <Tilt from={3} degrees={1.6}>
          <Tape from={3} degrees={-3} className="-top-3.5 left-1/3 w-28" />
          <SystemStatus />
        </Tilt>
        {/* Not tilted: it would trap the dodging button behind its neighbors. */}
        <div className="relative min-w-0 xl:col-span-2">
          <Tape from={5} degrees={-6} className="-bottom-3 left-1/4 w-40" />
          <AccountsTable />
        </div>
        <Tilt from={3} degrees={-1.4}>
          <Tape from={5} degrees={42} className="-right-9 top-3 w-32" />
          <RegionChart />
        </Tilt>
      </div>
    </>
  );
}
