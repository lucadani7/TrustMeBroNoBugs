"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useClearToasts, useToast } from "@/components/ui/toast";
import {
  getClientMode,
  getServerClientMode,
  setClientMode,
  subscribeToClientMode,
} from "@/lib/client-mode-store";

/** Seconds of demo after which each stage of decay begins. */
export const DECAY_SCHEDULE_S = [15, 35, 60, 90, 120] as const;

/** By now the front door has been open for a while. */
const INTRUSION_STAGE = 3;
const FINAL_STAGE = DECAY_SCHEDULE_S.length;

/** Deadlines only ever move in one direction. */
const DEADLINES = [
  "Friday, 5:00 PM",
  "Thursday, 5:00 PM",
  "Tomorrow, 9:00 AM",
  "Today, 3:00 PM",
  "In 10 minutes",
  "Yesterday",
] as const;

const MAX_AI_LEVEL = 3;

interface DemoState {
  /** 0 is pristine, 5 is held together by tape. Always 0 while the client watches. */
  stage: number;
  isClientWatching: boolean;
  toggleClientWatching: () => void;
  restart: () => void;
  /** Jumps to the next stage, for people with no time to watch things fail. */
  skipToNextStage: () => void;
  deadline: string;
  /** Moves the deadline earlier and returns the new one. */
  moveDeadline: () => string;
  /** Sparkles per button. */
  aiLevel: number;
  addAi: () => void;
  blameCount: number;
  blameBackend: () => void;
  isAuditOpen: boolean;
  openAudit: () => void;
  closeAudit: () => void;
}

const DemoContext = createContext<DemoState | null>(null);

export function useDemo(): DemoState {
  const demo = useContext(DemoContext);
  if (!demo) throw new Error("useDemo must be used inside <DemoProvider>");
  return demo;
}

function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches("input, textarea, select"))
  );
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [elapsed, setElapsed] = useState(0);
  const isClientWatching = useSyncExternalStore(
    subscribeToClientMode,
    getClientMode,
    getServerClientMode,
  );
  const [deadlineIndex, setDeadlineIndex] = useState(0);
  const [aiLevel, setAiLevel] = useState(0);
  const [blameCount, setBlameCount] = useState(0);
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const showToast = useToast();
  const clearToasts = useClearToasts();

  const decay = DECAY_SCHEDULE_S.filter((seconds) => elapsed >= seconds).length;
  const isFullyDecayed = decay === FINAL_STAGE;
  const hasIntruder = decay >= INTRUSION_STAGE;

  useEffect(() => {
    // Software only breaks when nobody important is looking.
    if (isClientWatching || isFullyDecayed) return;
    const timer = setInterval(() => setElapsed((seconds) => seconds + 1), 1000);
    return () => clearInterval(timer);
  }, [isClientWatching, isFullyDecayed]);

  useEffect(() => {
    if (hasIntruder) {
      showToast("New sign-in from Pyongyang. They used the password from the comment.", "error");
    }
  }, [hasIntruder, showToast]);

  useEffect(() => {
    if (isFullyDecayed) {
      showToast("The demo has been running for 2 minutes. Nobody tested it for that long.", "error");
    }
  }, [isFullyDecayed, showToast]);

  const toggleClientWatching = useCallback(() => {
    clearToasts();
    if (isClientWatching) {
      showToast("The client left. You can breathe now.");
    } else {
      // Destroy the evidence.
      console.clear();
      console.info("All systems nominal.");
    }
    setClientMode(!isClientWatching);
  }, [clearToasts, isClientWatching, showToast]);

  const restart = useCallback(() => {
    clearToasts();
    setElapsed(0);
    setDeadlineIndex(0);
    setAiLevel(0);
    setBlameCount(0);
    setIsAuditOpen(false);
  }, [clearToasts]);

  const skipToNextStage = useCallback(() => {
    setElapsed((seconds) => DECAY_SCHEDULE_S.find((start) => start > seconds) ?? seconds);
  }, []);

  const moveDeadline = useCallback(() => {
    const next = Math.min(deadlineIndex + 1, DEADLINES.length - 1);
    setDeadlineIndex(next);
    return DEADLINES[next];
  }, [deadlineIndex]);

  const addAi = useCallback(() => {
    setAiLevel((level) => Math.min(level + 1, MAX_AI_LEVEL));
  }, []);

  const blameBackend = useCallback(() => setBlameCount((count) => count + 1), []);
  const openAudit = useCallback(() => setIsAuditOpen(true), []);
  const closeAudit = useCallback(() => setIsAuditOpen(false), []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const hasModifier = event.metaKey || event.ctrlKey || event.altKey;
      if (event.key.toLowerCase() !== "c" || hasModifier || event.repeat) return;
      if (isTyping(event.target)) return;
      toggleClientWatching();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleClientWatching]);

  const demo = useMemo(
    () => ({
      stage: isClientWatching ? 0 : decay,
      isClientWatching,
      toggleClientWatching,
      restart,
      skipToNextStage,
      deadline: DEADLINES[deadlineIndex],
      moveDeadline,
      // The AI exists exactly as long as the client is looking at it.
      aiLevel: isClientWatching ? 1 : aiLevel,
      addAi,
      blameCount,
      blameBackend,
      // Security incidents do not exist while the client watches.
      isAuditOpen: isAuditOpen && !isClientWatching,
      openAudit,
      closeAudit,
    }),
    [
      addAi,
      aiLevel,
      blameBackend,
      blameCount,
      closeAudit,
      deadlineIndex,
      decay,
      isAuditOpen,
      isClientWatching,
      moveDeadline,
      openAudit,
      restart,
      skipToNextStage,
      toggleClientWatching,
    ],
  );

  return <DemoContext value={demo}>{children}</DemoContext>;
}
