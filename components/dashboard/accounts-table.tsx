"use client";

import { useDemo } from "@/components/demo/demo-provider";
import { Card } from "@/components/ui/card";
import { DodgingButton } from "@/components/ui/dodging-button";
import { ACCOUNTS, CLIENT_ACCOUNTS } from "@/lib/fake-data";
import { formatInteger } from "@/lib/format";

export function AccountsTable() {
  const { isClientWatching } = useDemo();
  const accounts = isClientWatching ? CLIENT_ACCOUNTS : ACCOUNTS;

  return (
    <Card
      title="Top accounts"
      description="Ranked by contract value"
      action={
        <DodgingButton
          label={isClientWatching ? "View All" : "View Real Data"}
          caughtMessage="You caught it. There is no real data."
          clientMessage="All accounts are already shown."
        />
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-muted">
            <tr className="border-b border-line">
              <th className="py-2.5 pr-4 font-normal">Account</th>
              <th className="py-2.5 pr-4 font-normal">Plan</th>
              <th className="py-2.5 pr-4 text-right font-normal">Seats</th>
              <th className="py-2.5 font-normal">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {accounts.map(({ name, plan, seats, status }) => (
              <tr key={name}>
                <td className="py-3 pr-4 font-medium">{name}</td>
                <td className="py-3 pr-4 whitespace-nowrap text-muted">{plan}</td>
                <td className="py-3 pr-4 text-right tabular-nums">{formatInteger(seats)}</td>
                <td className="py-3 text-muted">{status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
