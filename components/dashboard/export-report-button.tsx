"use client";

import { animate } from "framer-motion";
import { CircleCheck, Download, ServerCrash } from "lucide-react";
import { useEffect, useState } from "react";
import { useDemo } from "@/components/demo/demo-provider";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

const LOADING_DURATION_S = 5;
const FREEZE_DURATION_MS = 3000;
/** Scientifically proven to be the most painful number. */
const FREEZE_AT = 99;

type ExportMode = "chaos" | "client";

function getStage(progress: number, mode: ExportMode): string {
  if (progress < 30) return "Collecting data...";
  if (progress < 60) return "Rendering charts...";
  if (progress < 85) return mode === "client" ? "Applying your branding..." : "Moving the logo 1px to the left...";
  if (progress < FREEZE_AT) return "Compressing PDF...";
  return "Almost there...";
}

export function ExportReportButton() {
  const { isClientWatching } = useDemo();
  const mode: ExportMode = isClientWatching ? "client" : "chaos";
  // Remembering the mode hides a doomed export the moment the client looks.
  const [openMode, setOpenMode] = useState<ExportMode | null>(null);
  const [attempt, setAttempt] = useState(1);

  return (
    <>
      <Button onClick={() => setOpenMode(mode)}>
        <Download className="size-4" aria-hidden="true" />
        Export PDF Report
      </Button>
      {openMode === mode && (
        <Modal label="Export PDF report" onClose={() => setOpenMode(null)}>
          <ExportProgress
            // A new key restarts the whole charade from 0%.
            key={attempt}
            mode={mode}
            onRetry={() => setAttempt((current) => current + 1)}
            onClose={() => setOpenMode(null)}
          />
        </Modal>
      )}
    </>
  );
}

interface ExportProgressProps {
  mode: ExportMode;
  onRetry: () => void;
  onClose: () => void;
}

function ExportProgress({ mode, onRetry, onClose }: ExportProgressProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const isClientMode = mode === "client";

  useEffect(() => {
    const controls = animate(0, isClientMode ? 100 : FREEZE_AT, {
      duration: LOADING_DURATION_S,
      ease: [0.3, 0.1, 0.2, 1],
      onUpdate: (value) => setProgress(Math.round(value)),
    });
    const doneTimer = setTimeout(
      () => setIsDone(true),
      LOADING_DURATION_S * 1000 + (isClientMode ? 400 : FREEZE_DURATION_MS),
    );
    return () => {
      controls.stop();
      clearTimeout(doneTimer);
    };
  }, [isClientMode]);

  if (isDone && isClientMode) {
    return (
      <div role="status">
        <CircleCheck className="size-6 text-good" aria-hidden="true" />
        <h2 className="mt-4 text-lg font-semibold">Your report is ready</h2>
        {/* Which inbox? Great question. Next slide. */}
        <p className="mt-2 text-sm text-muted">We sent the PDF to your inbox.</p>
        <div className="mt-6 flex justify-end">
          <Button onClick={onClose}>Done</Button>
        </div>
      </div>
    );
  }

  if (isDone) {
    return (
      <div role="alert">
        <ServerCrash className="size-6 text-bad" aria-hidden="true" />
        <h2 className="mt-4 text-lg font-semibold">
          502 Bad Gateway: Backend developer is on PTO
        </h2>
        <p className="mt-2 text-sm text-muted">
          Your report is 99% complete. The last 1% needs someone with database access.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button onClick={onRetry}>Try again</Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <h2 className="text-lg font-semibold">Exporting PDF report</h2>
      <div className="mt-5 flex justify-between text-sm">
        <span className="text-muted">{getStage(progress, mode)}</span>
        <span className="font-medium tabular-nums">{progress}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="Export progress"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-2 h-2 overflow-hidden rounded-full bg-line"
      >
        <div className="h-full bg-accent" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-6 flex justify-end">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </>
  );
}
