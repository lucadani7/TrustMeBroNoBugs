"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Tape, Tilt } from "@/components/demo/decay";
import { useDemo } from "@/components/demo/demo-provider";
import { useToast } from "@/components/ui/toast";
import { TASKS } from "@/lib/fake-records";

const COLUMNS = ["To do", "In progress", "Almost done", "Done"] as const;
type Column = (typeof COLUMNS)[number];

const EMPTY_COLUMN: Record<Column, string> = {
  "To do": "Nothing. Planning went great.",
  "In progress": "Nothing. We skip this step.",
  "Almost done": "Nothing here yet.",
  Done: "Any day now.",
};

const REJECTIONS = [
  "Moved to Done. QA moved it back.",
  "It was done until somebody tested it.",
  "Done, except for the hard part.",
  "Reopened: the client had one small request.",
] as const;

/** How far to the right a card must travel to feel hopeful. */
const HOPE_DISTANCE_PX = 80;

/** Zeno's sprint: every attempt covers half of the remaining distance. */
function getCloser(progress: number): number {
  return Math.min(progress + (100 - progress) / 2, 99.999);
}

function formatProgress(progress: number): string {
  // Rounded down, so only the client ever gets to see 100%.
  return `${Math.floor(progress * 1000) / 1000}%`;
}

export function ReportsBoard() {
  const { isClientWatching } = useDemo();
  const [progress, setProgress] = useState(() => TASKS.map((task) => task.progress));
  const [attempts, setAttempts] = useState(0);
  const showToast = useToast();

  function tryToFinish(taskIndex: number) {
    setProgress((current) =>
      current.map((value, index) => (index === taskIndex ? getCloser(value) : value)),
    );
    setAttempts((count) => count + 1);
    showToast(REJECTIONS[attempts % REJECTIONS.length]);
  }

  function getColumn(taskIndex: number): Column {
    if (!isClientWatching) return "Almost done";
    return TASKS[taskIndex].isDoneForClient ? "Done" : "In progress";
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {COLUMNS.map((column) => {
        const taskIndexes = TASKS.map((_, index) => index).filter(
          (index) => getColumn(index) === column,
        );
        return (
          <section
            key={column}
            aria-label={column}
            // Raised, so a dragged card passes over the other columns.
            className={`rounded-lg bg-surface p-3 ${taskIndexes.length > 0 ? "relative z-10" : ""}`}
          >
            <h2 className="flex justify-between px-1.5 py-1 text-sm font-medium">
              {column}
              <span className="font-normal text-muted">{taskIndexes.length}</span>
            </h2>

            {taskIndexes.length === 0 && (
              <p className="px-1.5 py-6 text-sm text-muted">
                {isClientWatching ? "All clear." : EMPTY_COLUMN[column]}
              </p>
            )}
            <ul className="mt-2 space-y-2.5">
              {taskIndexes.map((index) => (
                <li key={index}>
                  <Tilt from={(index % 5) + 1} degrees={index % 2 ? 1.6 : -1.4}>
                    {index % 3 === 0 && (
                      <Tape from={3} degrees={-5} className="-top-3 left-1/3 w-20" />
                    )}
                    <TaskCard
                      title={isClientWatching ? TASKS[index].clientTitle : TASKS[index].title}
                      owner={isClientWatching ? undefined : TASKS[index].owner}
                      progress={column === "Done" ? 100 : progress[index]}
                      onFinish={isClientWatching ? undefined : () => tryToFinish(index)}
                    />
                  </Tilt>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

interface TaskCardProps {
  title: string;
  owner?: string;
  progress: number;
  /** Without it the card is read-only, because the client is watching. */
  onFinish?: () => void;
}

function TaskCard({ title, owner, progress, onFinish }: TaskCardProps) {
  return (
    <motion.article
      drag={onFinish ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.9}
      whileDrag={{ rotate: 3, zIndex: 30, cursor: "grabbing" }}
      onDragEnd={(_, { offset }) => {
        if (offset.x > HOPE_DISTANCE_PX) onFinish?.();
      }}
      className={`relative rounded-md border border-line bg-canvas p-3.5 text-sm select-none ${onFinish ? "cursor-grab" : ""}`}
    >
      <h3 className="font-medium">{title}</h3>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
        <div
          className={`h-full transition-[width] ${progress === 100 ? "bg-good" : "bg-accent"}`}
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-2 flex justify-between gap-2 text-muted">
        <span className="tabular-nums">{formatProgress(progress)}</span>
        {owner && <span>{owner}</span>}
      </div>
      {onFinish && (
        <button
          type="button"
          onClick={onFinish}
          className="ai-ready mt-3 text-accent underline-offset-4 hover:underline"
        >
          Mark as done
        </button>
      )}
    </motion.article>
  );
}
