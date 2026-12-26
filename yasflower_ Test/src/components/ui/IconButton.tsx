import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export type IconButtonVariant = "ghost" | "soft" | "surface";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  "aria-label": string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  active?: boolean;
  icon: ReactNode;
}

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  ghost: "bg-transparent text-text hover:bg-rose-50 hover:text-rose-700",
  soft: "bg-rose-50 text-rose-700 hover:bg-rose-100",
  surface:
    "bg-bg text-text border border-border shadow-1 hover:border-border-strong hover:text-rose-700",
};

const SIZE_CLASSES: Record<IconButtonSize, string> = {
  sm: "w-9 h-9 [&_svg]:w-[18px] [&_svg]:h-[18px]",
  md: "w-11 h-11 [&_svg]:w-5 [&_svg]:h-5",
  lg: "w-[52px] h-[52px] [&_svg]:w-6 [&_svg]:h-6",
};

export function IconButton({
  variant = "ghost",
  size = "md",
  active = false,
  disabled,
  icon,
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      aria-pressed={active || undefined}
      className={cn(
        "btn-boutique inline-flex items-center justify-center rounded-pill shrink-0 cursor-pointer",
        SIZE_CLASSES[size],
        disabled
          ? "bg-surface-2 text-text-3 border border-transparent cursor-not-allowed"
          : active
            ? "bg-rose-100 text-rose-600 border border-rose-200"
            : VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      <span className="inline-flex items-center justify-center" aria-hidden="true">
        {icon}
      </span>
    </button>
  );
}
