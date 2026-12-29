"use client";

import clsx from "clsx";
import { Eye, EyeOff, RotateCcw } from "lucide-react";
import { useDemo } from "./demo-provider";

/** The restart button only shows up once there is something to hide. */
const RESTART_FROM_STAGE = 2;

const controlStyles =
  "flex items-center gap-2 rounded-md px-2.5 py-2 text-sm whitespace-nowrap transition-colors";

export function DemoControls() {
  const { stage, isClientWatching, toggleClientWatching, restart } = useDemo();

  return (
    <div className="flex flex-wrap gap-1 lg:flex-col">
      {stage >= RESTART_FROM_STAGE && (
        <button
          type="button"
          onClick={restart}
          className={clsx(controlStyles, "bg-accent font-medium text-white hover:bg-accent-strong")}
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Restart demo
        </button>
      )}
      <button
        type="button"
        aria-label="Client is watching"
        aria-pressed={isClientWatching}
        aria-keyshortcuts="c"
        onClick={toggleClientWatching}
        className={clsx(controlStyles, "text-muted hover:bg-line/60 hover:text-ink")}
      >
        {isClientWatching ? (
          // The client can see this label too, so it has to look innocent.
          <>
            <Eye className="size-4" aria-hidden="true" />
            Live view
          </>
        ) : (
          <>
            <EyeOff className="size-4" aria-hidden="true" />
            <span className="flex-1 text-left">Client is watching</span>
            <kbd className="hidden rounded border border-line bg-canvas px-1.5 font-sans text-xs lg:block">
              C
            </kbd>
          </>
        )}
      </button>
    </div>
  );
}
