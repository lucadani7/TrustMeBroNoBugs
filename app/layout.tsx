import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import type { ReactNode } from "react";
import { DevToolsMessages } from "@/components/easter-eggs/devtools-messages";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrustMeBro | A satire project",
  description: 
    "A satirical SaaS dashboard for demos that are not ready. Not a real product: all companies and data are made up.",
  // Asks the Dark Reader extension to stay out. Our dark mode is broken enough.
  other: { "darkreader-lock": "true" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // Browser extensions add attributes to <html> before React hydrates.
    // This only silences mismatches on this element, not on its children.
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body>
        <ToastProvider>{children}</ToastProvider>
        <DevToolsMessages />
      </body>
    </html>
  );
}
