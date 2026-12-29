"use client";

import { useEffect, useRef, useState } from "react";
import { randomBetween } from "@/lib/fake-data";

/** Full-screen crash. The percentage does not stop at 100, like the budget. */
export function DeployCrashScreen({ onRollback }: { onRollback: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    const timer = setInterval(
      () => setProgress((current) => current + Math.round(randomBetween(2, 14))),
      600,
    );
    return () => {
      clearInterval(timer);
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="crash-title"
      onCancel={(event) => {
        event.preventDefault();
        onRollback();
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#0a4fb5] text-white"
    >
      <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-center px-6 py-12">
        <p className="text-7xl" aria-hidden="true">
          :/
        </p>
        <h2 id="crash-title" className="mt-8 text-3xl leading-snug">
          Production ran into a problem, and the problem was us.
        </h2>
        <p className="mt-6 text-xl">
          Scheduled Maintenance is in progress. We scheduled it 4 seconds ago.
        </p>
        <p className="mt-6 text-xl tabular-nums">{progress}% complete</p>
        <p className="mt-10 text-white/85">
          Stop code: DEPLOYED_ON_A_FRIDAY
          <br />
          What failed: confidence.sys
        </p>
        <button
          type="button"
          onClick={onRollback}
          className="mt-10 self-start rounded-md bg-white px-4 py-2.5 font-medium text-[#0a4fb5] hover:bg-white/90 focus-visible:outline-white"
        >
          Roll back and tell no one
        </button>
      </div>
    </dialog>
  );
}
