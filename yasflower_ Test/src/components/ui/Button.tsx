"use client";

import type {
  ButtonHTMLAttributes,
  CSSProperties,
  PointerEvent,
  ReactNode,
} from "react";
import { Check, Loader2 } from "lucide-react";
import { cn } from "./cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "soft"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  success?: boolean;
  successLabel?: string;
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  /** Gently nudges the end icon left in RTL on hover. */
  directionalIcon?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-rose-600 text-bg btn-has-lift-shadow",
  secondary: "bg-leaf-700 text-bg btn-has-lift-shadow",
  soft: "bg-rose-100 text-rose-700 hover:text-bg btn-has-lift-shadow",
  outline:
    "bg-bg text-text border-[1.5px] border-border-strong hover:border-rose-600 hover:text-bg btn-has-lift-shadow",
  ghost: "bg-transparent text-text hover:text-rose-700",
  danger: "bg-danger text-bg btn-has-lift-shadow",
};

const BLOOM_COLOR: Record<ButtonVariant, string> = {
  primary: "var(--rose-700)",
  secondary: "var(--leaf-800)",
  soft: "var(--rose-600)",
  outline: "var(--rose-600)",
  ghost: "var(--rose-50)",
  danger: "var(--danger-hover)",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-5 text-[13px]",
  md: "h-11 px-5 text-[14px]",
  lg: "h-[52px] px-6 text-[15px]",
};

/**
 * Updates the circular petal bloom origin directly via CSS variables on
 * pointerenter / pointerleave (zero React re-renders, zero gradients).
 */
function updateBloomOrigin(e: PointerEvent<HTMLButtonElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const diameter = Math.ceil(Math.hypot(rect.width, rect.height) * 2.15);

  el.style.setProperty("--btn-x", `${x}px`);
  el.style.setProperty("--btn-y", `${y}px`);
  el.style.setProperty("--btn-d", `${diameter}px`);
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  success = false,
  successLabel = "اضافه شد",
  fullWidth = false,
  startIcon,
  endIcon,
  directionalIcon = false,
  disabled,
  className,
  style,
  type = "button",
  onPointerEnter,
  onPointerLeave,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const showBloom = !isDisabled && !success;

  const mergedStyle: CSSProperties = {
    ...style,
    ...(showBloom
      ? ({ "--btn-bloom-bg": BLOOM_COLOR[variant] } as CSSProperties)
      : {}),
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={mergedStyle}
      onPointerEnter={(e) => {
        if (showBloom && e.pointerType === "mouse") {
          updateBloomOrigin(e);
        }
        onPointerEnter?.(e);
      }}
      onPointerLeave={(e) => {
        if (showBloom && e.pointerType === "mouse") {
          updateBloomOrigin(e);
        }
        onPointerLeave?.(e);
      }}
      className={cn(
        "btn-boutique inline-flex items-center justify-center rounded-pill font-bold whitespace-nowrap select-none cursor-pointer",
        SIZE_CLASSES[size],
        isDisabled && !loading
          ? "bg-surface-2 text-text-3 border border-transparent cursor-not-allowed"
          : success
            ? "bg-leaf-700 text-bg border border-transparent"
            : VARIANT_CLASSES[variant],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {showBloom ? <span className="btn-bloom-layer" aria-hidden="true" /> : null}

      {/* Steady crisp Persian label above the bloom layer; width stays locked on loading/success */}
      <span
        className={cn(
          "relative z-10 inline-flex items-center justify-center gap-2",
          (loading || success) && "invisible",
        )}
      >
        {startIcon ? (
          <span className="inline-flex shrink-0 [&_svg]:w-5 [&_svg]:h-5" aria-hidden="true">
            {startIcon}
          </span>
        ) : null}
        <span>{children}</span>
        {endIcon ? (
          <span
            className={cn(
              "btn-icon inline-flex shrink-0 [&_svg]:w-5 [&_svg]:h-5",
              directionalIcon && "btn-icon-dir",
            )}
            aria-hidden="true"
          >
            {endIcon}
          </span>
        ) : null}
      </span>

      {loading ? (
        <span className="absolute inset-0 z-10 inline-flex items-center justify-center">
          <Loader2 className="w-5 h-5 animate-spin" strokeWidth={1.75} aria-hidden="true" />
        </span>
      ) : null}

      {!loading && success ? (
        <span className="absolute inset-0 z-10 inline-flex items-center justify-center gap-1.5">
          <Check className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{successLabel}</span>
        </span>
      ) : null}
    </button>
  );
}
