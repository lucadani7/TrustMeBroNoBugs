"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Tape, Tilt } from "@/components/demo/decay";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { InvoicesTable } from "./invoices-table";

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;
/** It was a small screenshot. */
const BASE_BLUR_PX = 0.45;
const BLUR_PER_ZOOM_PX = 1.4;

/** The invoices page, as captured the one time it worked. */
export function InvoicesScreenshot() {
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const showToast = useToast();

  function zoomIn() {
    const next = Math.min(zoom + ZOOM_STEP, MAX_ZOOM);
    setZoom(next);
    if (next === MAX_ZOOM) showToast("We asked you not to zoom in.", "error");
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">Please don&apos;t zoom in.</p>
        <div className="flex items-center gap-1">
          <Button
            variant="secondary"
            aria-label="Zoom out"
            disabled={zoom === MIN_ZOOM}
            onClick={() => setZoom((current) => Math.max(current - ZOOM_STEP, MIN_ZOOM))}
          >
            <Minus className="size-4" aria-hidden="true" />
          </Button>
          <span className="w-14 text-center text-sm tabular-nums">{zoom * 100}%</span>
          <Button
            variant="secondary"
            aria-label="Zoom in"
            disabled={zoom === MAX_ZOOM}
            onClick={zoomIn}
          >
            <Plus className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      <Tilt from={3} degrees={-1}>
        <Tape from={1} degrees={-40} className="top-2 -left-9 w-32" />
        <Tape from={2} degrees={40} className="top-2 -right-9 w-32" />
        <Tape from={4} degrees={3} className="-bottom-3.5 left-1/2 w-40" />
        <div className="relative overflow-hidden rounded-lg border border-line">
          <div
            inert
            className="origin-top-left bg-canvas transition-[scale,filter] duration-300"
            style={{
              scale: zoom,
              filter: `blur(${BASE_BLUR_PX + (zoom - 1) * BLUR_PER_ZOOM_PX}px)`,
            }}
          >
            <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
              <span className="size-3 rounded-full bg-baseline" />
              <span className="size-3 rounded-full bg-baseline" />
              <span className="size-3 rounded-full bg-baseline" />
              <span className="ml-3 text-xs text-muted">
                Screenshot at 23.47.12 (2) FINAL use this one.png
              </span>
            </div>
            <div className="flex items-center justify-between px-5 pt-5 pb-3">
              <span className="text-lg font-semibold">All invoices</span>
              <span className="rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-white">
                New invoice
              </span>
            </div>
            <InvoicesTable />
            {/* Somebody forgot to hide the cursor. */}
            <svg viewBox="0 0 16 24" className="absolute top-[58%] left-[42%] h-6">
              <path
                d="M1 1v17l4-4 3 8 3-1-3-8h6z"
                className="fill-ink stroke-white"
                strokeWidth="1.2"
              />
            </svg>
          </div>
          <button
            type="button"
            aria-label="Screenshot of the invoices page"
            onClick={() => showToast("That's a picture of a button.")}
            className="absolute inset-0 rounded-lg outline-offset-[-3px]"
          />
        </div>
      </Tilt>
    </>
  );
}
