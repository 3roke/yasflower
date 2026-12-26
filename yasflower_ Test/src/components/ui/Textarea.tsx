"use client";

import { useId, type TextareaHTMLAttributes } from "react";
import { AlertCircle } from "lucide-react";
import { toPersianDigits } from "@/lib/digits";
import { cn } from "./cn";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  showCount?: boolean;
}

export function Textarea({
  label,
  optional = false,
  hint,
  error,
  showCount = false,
  maxLength,
  value,
  defaultValue,
  id,
  disabled,
  className,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const messageId = `${textareaId}-message`;
  const hasMessage = Boolean(error || hint);
  const currentLength =
    typeof value === "string"
      ? value.length
      : typeof defaultValue === "string"
        ? defaultValue.length
        : 0;

  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <label
          htmlFor={textareaId}
          className="flex items-center gap-1.5 type-small font-medium text-text"
        >
          <span>{label}</span>
          {optional ? (
            <span className="type-caption text-text-3">(اختیاری)</span>
          ) : null}
        </label>
      ) : null}

      <textarea
        id={textareaId}
        disabled={disabled}
        maxLength={maxLength}
        value={value}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={hasMessage ? messageId : undefined}
        className={cn(
          "min-h-[112px] w-full rounded-textarea border px-4 py-3 text-[16px] leading-relaxed resize-y transition-[border-color,box-shadow] duration-200",
          "placeholder:text-text-3 focus:outline-none",
          disabled
            ? "bg-surface-2 border-border text-text-3 cursor-not-allowed"
            : error
              ? "bg-bg border-danger text-text focus:border-danger focus:ring-[3px] focus:ring-danger-bg"
              : "bg-bg border-border-strong text-text focus:border-rose-600 focus:ring-[3px] focus:ring-rose-100",
          className,
        )}
        {...props}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          {error ? (
            <p
              id={messageId}
              role="alert"
              className="flex items-start gap-1.5 type-caption text-danger"
            >
              <AlertCircle
                className="w-4 h-4 shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{error}</span>
            </p>
          ) : hint ? (
            <p id={messageId} className="type-caption text-text-3">
              {hint}
            </p>
          ) : null}
        </div>

        {showCount && typeof maxLength === "number" ? (
          <span className="type-caption text-text-3 price-nums shrink-0">
            {toPersianDigits(currentLength)}/{toPersianDigits(maxLength)}
          </span>
        ) : null}
      </div>
    </div>
  );
}
