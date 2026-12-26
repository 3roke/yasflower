"use client";

import { useId } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "./cn";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  meta?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name?: string;
  label?: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
}

export function RadioGroup({
  name,
  label,
  options,
  value,
  onChange,
  error,
  className,
}: RadioGroupProps) {
  const generatedName = useId();
  const groupName = name ?? generatedName;

  return (
    <fieldset className={cn("w-full space-y-2.5", className)}>
      {label ? (
        <legend className="type-small font-bold text-text mb-1">{label}</legend>
      ) : null}

      <div className="space-y-2">
        {options.map((opt) => {
          const isSelected = value === opt.value;
          return (
            <label
              key={opt.value}
              className={cn(
                "flex min-h-[48px] items-start gap-3 rounded-input border p-3.5 transition-[border-color,background-color] duration-200",
                opt.disabled
                  ? "bg-surface-2 border-border text-text-3 cursor-not-allowed"
                  : isSelected
                    ? "bg-rose-50 border-rose-600 cursor-pointer"
                    : "bg-bg border-border-strong hover:border-rose-300 cursor-pointer",
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={opt.value}
                checked={isSelected}
                disabled={opt.disabled}
                onChange={() => onChange(opt.value)}
                className="sr-only peer"
              />
              <span
                className={cn(
                  "mt-0.5 w-5 h-5 rounded-pill border-[1.5px] inline-flex items-center justify-center shrink-0 transition-colors",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-leaf-600 peer-focus-visible:outline-offset-2",
                  opt.disabled
                    ? "border-border bg-surface-2"
                    : isSelected
                      ? "border-rose-600 bg-bg"
                      : "border-border-strong bg-bg",
                )}
                aria-hidden="true"
              >
                {isSelected ? (
                  <span className="w-2.5 h-2.5 rounded-pill bg-rose-600" />
                ) : null}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <span className="type-small font-bold text-text">
                    {opt.label}
                  </span>
                  {opt.meta ? (
                    <span className="type-caption text-text-2 price-nums">
                      {opt.meta}
                    </span>
                  ) : null}
                </span>
                {opt.description ? (
                  <span className="block type-caption text-text-2 mt-1">
                    {opt.description}
                  </span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>

      {error ? (
        <p role="alert" className="flex items-start gap-1.5 type-caption text-danger">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </fieldset>
  );
}
