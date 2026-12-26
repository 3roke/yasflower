"use client";

import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "./cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

export function Input({
  label,
  optional = false,
  hint,
  error,
  startIcon,
  endIcon,
  id,
  disabled,
  className,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const hasMessage = Boolean(error || hint);

  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="flex items-center gap-1.5 type-small font-medium text-text"
        >
          <span>{label}</span>
          {optional ? (
            <span className="type-caption text-text-3">(اختیاری)</span>
          ) : null}
        </label>
      ) : null}

      <div className="relative flex items-center">
        {startIcon ? (
          <span
            className="pointer-events-none absolute start-3.5 inline-flex text-text-3 [&_svg]:w-5 [&_svg]:h-5"
            aria-hidden="true"
          >
            {startIcon}
          </span>
        ) : null}

        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasMessage ? messageId : undefined}
          className={cn(
            "h-12 w-full rounded-input border px-4 text-[16px] leading-normal transition-[border-color,box-shadow] duration-200",
            "placeholder:text-text-3 focus:outline-none",
            startIcon ? "ps-11" : "",
            endIcon ? "pe-11" : "",
            disabled
              ? "bg-surface-2 border-border text-text-3 cursor-not-allowed"
              : error
                ? "bg-bg border-danger text-text focus:border-danger focus:ring-[3px] focus:ring-danger-bg"
                : "bg-bg border-border-strong text-text focus:border-rose-600 focus:ring-[3px] focus:ring-rose-100",
            className,
          )}
          {...props}
        />

        {endIcon ? (
          <span
            className="absolute end-3.5 inline-flex text-text-3 [&_svg]:w-5 [&_svg]:h-5"
            aria-hidden="true"
          >
            {endIcon}
          </span>
        ) : null}
      </div>

      {error ? (
        <p
          id={messageId}
          role="alert"
          className="flex items-start gap-1.5 type-caption text-danger"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={messageId} className="type-caption text-text-3">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
