import clsx from "clsx";
import type { ComponentPropsWithRef } from "react";

export type ButtonVariant = "primary" | "secondary" | "danger";

const BASE =
  "ai-ready inline-flex h-9 items-center justify-center gap-2 rounded-md px-3.5 text-sm font-medium whitespace-nowrap transition-colors disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-accent text-white hover:bg-accent-strong",
  secondary: "border border-line bg-canvas text-ink hover:bg-surface",
  danger: "bg-bad text-white hover:bg-bad/90",
};

export function buttonStyles(variant: ButtonVariant = "primary", className?: string) {
  return clsx(BASE, VARIANTS[variant], className);
}

interface ButtonProps extends ComponentPropsWithRef<"button"> {
  variant?: ButtonVariant;
}

export function Button({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonStyles(variant, className)} {...props} />;
}
