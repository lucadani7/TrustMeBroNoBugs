import { INVOICES } from "@/lib/fake-records";

export function InvoicesTable() {
  return (
    <table className="w-full min-w-2xl text-left text-sm">
      <thead className="text-muted">
        <tr className="border-b border-line">
          <th className="px-5 py-3 font-normal">Invoice</th>
          <th className="px-5 py-3 font-normal">Customer</th>
          <th className="px-5 py-3 text-right font-normal">Amount</th>
          <th className="px-5 py-3 font-normal">Due date</th>
          <th className="px-5 py-3 font-normal">Status</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-line">
        {INVOICES.map(({ number, customer, amount, due, status }) => (
          <tr key={number}>
            <td className="px-5 py-3.5 font-medium">{number}</td>
            <td className="px-5 py-3.5">{customer}</td>
            <td className="px-5 py-3.5 text-right tabular-nums">{amount}</td>
            <td className="px-5 py-3.5 text-muted">{due}</td>
            <td className="px-5 py-3.5 text-muted">{status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
