import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CustomersTable } from "@/components/customers/customers-table";

export const metadata: Metadata = { title: "Customers | TrustMeBro" };

export default function CustomersPage() {
  return (
    <>
      <PageHeader title="Customers" description="Every company that trusts us with its data." />
      <CustomersTable />
    </>
  );
}
