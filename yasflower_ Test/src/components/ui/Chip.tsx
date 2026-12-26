"use client";

import type { ButtonHTMLAttributes } from "react";
import { Check, X } from "lucide-react";
import { cn } from "./cn";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  size?: "sm" | "md";
  /** Renders a dismiss `X` icon for active filter chips. */
  removable?: boolean;
}

export function Chip({
  selected = false,
  size = "md",
  removable = false,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ChipProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      aria-pressed={removable ? undefined : selected}
      className={cn(
        "btn-boutique inline-flex items-center justify-center gap-1.5 rounded-pill border px-4 whitespace-nowrap cursor-pointer",
        size === "sm" ? "min-h-[36px] type-caption" : "min-h-[44px] type-small",
        disabled
          ? "bg-surface-2 border-border text-text-3 cursor-not-allowed"
          : selected
            ? "border-rose-600 bg-rose-50 text-rose-700 font-bold"
            : "border-border-strong bg-bg text-text hover:border-rose-300 hover:bg-surface",
        className,
      )}
      {...props}
    >
      {selected && !removable ? (
        <Check className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
      ) : null}
      <span>{children}</span>
      {removable ? (
        <X className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
      ) : null}
    </button>
  );
}
