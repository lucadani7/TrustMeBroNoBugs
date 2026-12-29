"use client";

import { useDemo } from "@/components/demo/demo-provider";
import { InvoicesScreenshot } from "./invoices-screenshot";
import { InvoicesTable } from "./invoices-table";

export function InvoicesView() {
  const { isClientWatching } = useDemo();
  if (!isClientWatching) return <InvoicesScreenshot />;

  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <InvoicesTable />
    </div>
  );
}
