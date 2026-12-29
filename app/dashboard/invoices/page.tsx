import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { InvoicesView } from "@/components/invoices/invoices-view";

export const metadata: Metadata = { title: "Invoices | TrustMeBro" };

export default function InvoicesPage() {
  return (
    <>
      <PageHeader title="Invoices" description="Billing history for the Client Demo workspace." />
      <InvoicesView />
    </>
  );
}
