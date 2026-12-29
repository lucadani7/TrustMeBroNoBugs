import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ReportsBoard } from "@/components/reports/reports-board";

export const metadata: Metadata = { title: "Reports | TrustMeBro" };

export default function ReportsPage() {
  return (
    <>
      <PageHeader title="Reports" description="Everything the team is shipping this sprint." />
      <ReportsBoard />
    </>
  );
}
