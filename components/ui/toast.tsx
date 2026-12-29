"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, Info, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ToastTone = "info" | "error";

interface Toast {
  id: number;
  message: string;
  tone: ToastTone;
}

type ShowToast = (message: string, tone?: ToastTone) => void;

const TOAST_DURATION_MS = 6000;
const MAX_TOASTS = 3;

interface ToastActions {
  showToast: ShowToast;
  clearToasts: () => void;
}

const ToastContext = createContext<ToastActions | null>(null);

function useToastActions(): ToastActions {
  const actions = useContext(ToastContext);
  if (!actions) throw new Error("Toast hooks must be used inside <ToastProvider>");
  return actions;
}

export function useToast(): ShowToast {
  return useToastActions().showToast;
}

export function useClearToasts(): () => void {
  return useToastActions().clearToasts;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback<ShowToast>(
    (message, tone = "info") => {
      const id = nextId.current++;
      setToasts((current) => [
        // The same excuse twice in a row looks unprofessional.
        ...current.filter((toast) => toast.message !== message).slice(1 - MAX_TOASTS),
        { id, message, tone },
      ]);
      setTimeout(() => dismiss(id), TOAST_DURATION_MS);
    },
    [dismiss],
  );

  const clearToasts = useCallback(() => setToasts([]), []);
  const actions = useMemo(() => ({ showToast, clearToasts }), [showToast, clearToasts]);

  return (
    <ToastContext value={actions}>
      {children}
      <div
        role="status"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-2"
      >
        <AnimatePresence>
          {toasts.map(({ id, message, tone }) => (
            <motion.div
              key={id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border border-white/20 bg-ink p-4 text-sm text-white"
            >
              {tone === "error" ? (
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-red-300" aria-hidden="true" />
              ) : (
                <Info className="mt-0.5 size-4 shrink-0 text-blue-300" aria-hidden="true" />
              )}
              <p className="flex-1">{message}</p>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismiss(id)}
                className="text-white/60 hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext>
  );
}
