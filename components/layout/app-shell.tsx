"use client";

import clsx from "clsx";
import { LogOut, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { CommandPalette } from "@/components/command/command-palette";
import { DecayingText } from "@/components/demo/decay";
import { DemoControls } from "@/components/demo/demo-controls";
import { useDemo } from "@/components/demo/demo-provider";
import { SecurityAudit } from "@/components/security/security-audit";
import { Logo } from "@/components/ui/logo";
import { SatireNotice } from "@/components/ui/satire-notice";
import { NAV_ITEMS } from "./nav-items";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { isClientWatching, restart, deadline, aiLevel, isAuditOpen, closeAudit } = useDemo();
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setIsPaletteOpen((isOpen) => {
        if (isOpen) return false;
        // Never stack it on top of a crash that is already in progress.
        return document.querySelector("dialog[open]") === null;
      });
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div
      data-ai={aiLevel || undefined}
      className="min-h-dvh overflow-x-clip lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]"
    >
      <div className="border-b border-line bg-surface px-4 py-4 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:overflow-y-auto lg:border-r lg:border-b-0">
        <div className="flex items-center gap-4 px-2.5">
          <Logo />
          <button
            type="button"
            aria-label="Search"
            onClick={() => setIsPaletteOpen(true)}
            className="ml-auto text-muted hover:text-ink lg:hidden"
          >
            <Search className="size-4" aria-hidden="true" />
          </button>
          <Link href="/" onClick={restart} className="text-sm text-muted hover:text-ink lg:hidden">
            Sign out
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsPaletteOpen(true)}
          className="mt-6 hidden items-center gap-2.5 rounded-md border border-line bg-canvas px-2.5 py-1.5 text-sm text-muted hover:text-ink lg:flex"
        >
          <Search className="size-4" aria-hidden="true" />
          <span className="flex-1 text-left">Search</span>
          <kbd className="font-sans text-xs">⌘K</kbd>
        </button>

        <nav aria-label="Main" className="mt-4">
          <ul className="flex gap-1 overflow-x-auto lg:flex-col">
            {NAV_ITEMS.map(({ label, icon: Icon, href, breaksAt = Infinity }) => {
              const isCurrent = href === pathname;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={clsx(
                      "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm whitespace-nowrap transition-colors",
                      isCurrent
                        ? "bg-line font-medium text-ink"
                        : "text-muted hover:bg-line/60 hover:text-ink",
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    <DecayingText from={breaksAt} broken="undefined">
                      {label}
                    </DecayingText>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-3 lg:mt-auto lg:pt-6">
          <DemoControls />
        </div>
        <dl className="mt-4 hidden border-t border-line px-2.5 pt-4 text-sm lg:block">
          <dt className="text-muted">Launch</dt>
          <dd className="font-medium">{isClientWatching ? "On track" : deadline}</dd>
        </dl>
        <div className="mt-4 hidden items-center justify-between border-t border-line px-2.5 pt-4 lg:flex">
          <div className="text-sm">
            <p className="font-medium">Client Demo</p>
            <p className="text-muted">Enterprise plan</p>
          </div>
          <Link
            href="/"
            onClick={restart}
            aria-label="Sign out"
            className="rounded-md p-2 text-muted hover:bg-line hover:text-ink"
          >
            <LogOut className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col px-5 py-8 sm:px-8 lg:py-10">
        <main className="flex-1">{children}</main>
        <footer className="mt-12 border-t border-line pt-5">
          <SatireNotice />
        </footer>
      </div>

      {isPaletteOpen && <CommandPalette onClose={() => setIsPaletteOpen(false)} />}
      {isAuditOpen && <SecurityAudit onClose={closeAudit} />}
    </div>
  );
}
