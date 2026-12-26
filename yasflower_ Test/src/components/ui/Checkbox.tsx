"use client";

import { useId, type InputHTMLAttributes } from "react";
import { Check } from "lucide-react";
import { cn } from "./cn";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
}

export function Checkbox({
  label,
  description,
  id,
  disabled,
  checked,
  className,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <label
      htmlFor={inputId}
      className={cn(
        "group flex min-h-[44px] items-start gap-3 py-1.5 select-none",
        disabled ? "cursor-not-allowed opacity-65" : "cursor-pointer",
        className,
      )}
    >
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input
          id={inputId}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          className="peer sr-only"
          {...props}
        />
        <span
          className={cn(
            "w-5 h-5 rounded-xs border-[1.5px] inline-flex items-center justify-center transition-colors duration-150",
            "border-border-strong bg-bg",
            "peer-checked:bg-rose-600 peer-checked:border-rose-600",
            "peer-focus-visible:outline-2 peer-focus-visible:outline-leaf-600 peer-focus-visible:outline-offset-2",
            disabled && "bg-surface-2 border-border",
          )}
          aria-hidden="true"
        />
        <Check
          className="pointer-events-none w-3.5 h-3.5 text-bg absolute inset-0 m-auto opacity-0 peer-checked:opacity-100 transition-opacity duration-150"
          strokeWidth={2.5}
          aria-hidden="true"
        />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block type-small font-medium text-text leading-snug">
          {label}
        </span>
        {description ? (
          <span className="block type-caption text-text-3 mt-0.5">
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
}
