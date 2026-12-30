# TrustMeBroNoBugs

> When the project is not ready, but the client wants to see the demo.

A satirical enterprise SaaS dashboard. It looks expensive until you touch it.

> [!NOTE]
> **This is satire, not a real product.** The company, customers, invoices and numbers are all made up. Any resemblance to your last sprint is purely coincidental.

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. No password works, so use **Temporary bypass for Friday demo**.

## Things to touch

| Where | What to do | What happens |
| --- | --- | --- |
| Login | Enter any password | It is wrong, but it is in a comment |
| Login artwork | Look at it from the side | Two planks |
| Dashboard | Do nothing for 2 minutes | It falls apart in 5 stages |
| KPI cards | Hover, then click | `NaN`, then gravity |
| System status | Hover | Panic |
| Charts | Hover, then click | Sources of questionable quality |
| Export PDF Report | Wait for it | 99% |
| View Real Data, Request Refund | Try to click | You can't (keyboard users can) |
| Customers | Search for any company | They are already a customer |
| Invoices | Zoom in | Please don't |
| Reports | Drag a card to Done | It comes back, slightly more done |
| Command palette (⌘K or Ctrl+K) | Blame backend, Add AI, Move deadline | Project management |
| Run security audit (⌘K) | Read the access log | Hackers with standards |
| Settings | Flip any switch, check active sessions | Regret |
| DevTools console | Open it | Confessions |

## Presenting to a client

Press **C** (or use **Client is watching** in the sidebar). The mess disappears (the satire label stays), every chart cites a data warehouse, the PDF export finishes, growth is a steady +24% and everything is suddenly powered by AI. It survives a refresh, too. Press **C** again and it all comes back.

In a hurry? Run **Break something** from the command palette to skip to the next stage of decay.

**Restart demo** appears in the sidebar once the dashboard starts to fall apart.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide React.

There is no backend. The password field is never read, stored or sent anywhere.
