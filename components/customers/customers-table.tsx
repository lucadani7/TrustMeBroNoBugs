"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { DecayingText, Tape, Tilt } from "@/components/demo/decay";
import { useDemo } from "@/components/demo/demo-provider";
import { Button } from "@/components/ui/button";
import { CLIENT_CUSTOMERS, CUSTOMERS, type Customer } from "@/lib/fake-records";
import { formatInteger } from "@/lib/format";

const CLAIMED_CUSTOMERS = 12_481;
const MIN_QUERY_LENGTH = 2;

/** "Is our competitor a customer of yours?" Yes. Whoever they are. */
function inventCustomer(name: string, isClientWatching: boolean): Customer {
  return {
    name: name.replace(/(^|\s)\S/g, (letter) => letter.toUpperCase()),
    plan: "Enterprise",
    since: isClientWatching ? "2021" : "2 seconds ago",
    health: isClientWatching ? "Healthy" : "Very new",
  };
}

export function CustomersTable() {
  const { isClientWatching } = useDemo();
  const [query, setQuery] = useState("");
  const [pages, setPages] = useState(1);

  const search = query.trim();
  const source = isClientWatching ? CLIENT_CUSTOMERS : CUSTOMERS;
  const matches = source.filter(({ name }) => name.toLowerCase().includes(search.toLowerCase()));

  let rows: Customer[] = matches;
  if (search.length >= MIN_QUERY_LENGTH && matches.length === 0) {
    rows = [inventCustomer(search, isClientWatching)];
  } else if (!search && !isClientWatching) {
    // Pagination: the same page, again.
    rows = Array.from({ length: pages }, () => matches).flat();
  }

  return (
    <>
      <label className="flex h-10 max-w-sm items-center gap-2.5 rounded-md border border-line px-3 focus-within:outline-2 focus-within:outline-accent">
        <Search className="size-4 text-muted" aria-hidden="true" />
        <span className="sr-only">Search customers</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for any company"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
        />
      </label>

      <Tilt from={3} degrees={0.7} className="mt-6">
        <Tape from={2} degrees={-4} className="-top-3.5 right-12 w-32" />
        <Tape from={4} degrees={7} className="-bottom-3.5 left-16 w-36" />
        <div className="overflow-x-auto rounded-lg border border-line bg-canvas">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface text-muted">
              <tr>
                <th className="px-5 py-3 font-normal">Customer</th>
                <th className="px-5 py-3 font-normal">Plan</th>
                <th className="px-5 py-3 font-normal">
                  <DecayingText from={4} broken="customer.since.toFixed is not a function">
                    Customer since
                  </DecayingText>
                </th>
                <th className="px-5 py-3 font-normal">Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map(({ name, plan, since, health }, index) => (
                <tr key={index}>
                  <td className="px-5 py-3.5 font-medium">{name}</td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-muted">{plan}</td>
                  <td className="px-5 py-3.5 whitespace-nowrap text-muted">{since}</td>
                  <td className="px-5 py-3.5 text-muted">{health}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Tilt>

      <div className="mt-6 flex items-center justify-between gap-4 text-sm text-muted">
        <p aria-live="polite">
          {search
            ? `${rows.length} ${rows.length === 1 ? "customer" : "customers"} found`
            : isClientWatching
              ? "Showing your largest customers"
              : `Showing ${rows.length} of ${formatInteger(CLAIMED_CUSTOMERS)} customers`}
        </p>
        {!search && !isClientWatching && (
          <Button variant="secondary" onClick={() => setPages((count) => count + 1)}>
            Load more
          </Button>
        )}
      </div>
    </>
  );
}
