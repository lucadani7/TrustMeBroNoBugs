"use client";

import clsx from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

interface ModalProps {
  label: string;
  onClose: () => void;
  children: ReactNode;
  /** Makes the window tremble, for features under visible stress. */
  shaky?: boolean;
  className?: string;
  position?: "center" | "top";
}

/** Render it to open it, unmount it to close it. */
export function Modal({ label, onClose, children, shaky = false, className, position = "center" }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className={clsx(
        "w-[calc(100%-2rem)] overflow-visible bg-transparent text-ink",
        position === "center" ? "m-auto max-w-md" : "mx-auto mt-[14vh] mb-auto max-w-xl",
      )}
    >
      <motion.div
        className={clsx("rounded-lg bg-canvas", className ?? "p-6")}
        animate={
          shaky && !reduceMotion
            ? { x: [0, -7, 6, -5, 7, -3, 0], rotate: [0, -0.6, 0.5, -0.4, 0.6, 0] }
            : undefined
        }
        transition={{ duration: 0.45, repeat: 2, repeatDelay: 0.9 }}
      >
        {children}
      </motion.div>
    </dialog>
  );
}
