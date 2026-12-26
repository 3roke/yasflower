import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export type BadgeVariant =
  | "discount"
  | "leaf"
  | "warning"
  | "danger"
  | "neutral"
  | "rose";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  icon?: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  discount: "bg-rose-100 text-rose-700",
  leaf: "bg-leaf-100 text-leaf-700",
  warning: "bg-warning-bg text-warning",
  danger: "bg-danger-bg text-danger",
  neutral: "bg-surface-2 text-text-2",
  rose: "bg-rose-50 text-rose-700 border border-rose-200",
};

export function Badge({
  variant = "neutral",
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-pill px-2.5 py-1 type-caption leading-none whitespace-nowrap",
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {icon ? (
        <span className="inline-flex shrink-0 [&_svg]:w-3.5 [&_svg]:h-3.5" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}
