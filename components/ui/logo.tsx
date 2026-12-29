export function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-semibold tracking-tight">
      <svg viewBox="0 0 32 32" className="size-6" aria-hidden="true">
        <rect width="32" height="32" rx="7" className="fill-accent" />
        {/* The gap in the check mark is intentional. The rest is not. */}
        <path
          d="M8 17l5 5 11-12"
          fill="none"
          stroke="white"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="15 4"
        />
      </svg>
      TrustMeBro
      <span className="rounded border border-accent/30 bg-accent/10 px-1.5 py-0.5 text-xs font-medium tracking-normal text-accent">
        Satire
      </span>
    </span>
  );
}
