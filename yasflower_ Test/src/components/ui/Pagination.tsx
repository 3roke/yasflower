"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { toPersianDigits } from "@/lib/digits";
import { cn } from "./cn";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
  className?: string;
}

function getPageTokens(page: number, totalPages: number): Array<number | "ellipsis"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const tokens: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);

  if (start > 2) tokens.push("ellipsis");
  for (let p = start; p <= end; p += 1) {
    tokens.push(p);
  }
  if (end < totalPages - 1) tokens.push("ellipsis");
  tokens.push(totalPages);
  return tokens;
}

/**
 * Accessible RTL pagination control with Persian digits (`>=44px` touch targets).
 */
export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const safePage = Math.max(1, Math.min(page, totalPages));
  const tokens = getPageTokens(safePage, totalPages);

  return (
    <nav
      aria-label="صفحه‌بندی"
      className={cn("flex items-center justify-center gap-1.5 flex-wrap pt-2", className)}
    >
      <button
        type="button"
        disabled={safePage <= 1}
        aria-label="صفحه قبلی"
        onClick={() => onPageChange(safePage - 1)}
        className={cn(
          "h-11 px-3.5 rounded-pill border inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-150",
          safePage <= 1
            ? "bg-surface-2 border-border text-text-3 cursor-not-allowed"
            : "bg-bg border-border-strong text-text hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 cursor-pointer",
        )}
      >
        <ChevronRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span className="hidden sm:inline">قبلی</span>
      </button>

      {tokens.map((token, idx) =>
        token === "ellipsis" ? (
          <span
            key={`ellipsis-${idx}`}
            aria-hidden="true"
            className="min-w-9 h-11 inline-flex items-center justify-center text-text-3 text-[14px]"
          >
            …
          </span>
        ) : (
          <button
            key={token}
            type="button"
            aria-current={token === safePage ? "page" : undefined}
            aria-label={`صفحه ${toPersianDigits(token)}`}
            onClick={() => onPageChange(token)}
            className={cn(
              "min-w-11 h-11 px-3 rounded-pill border text-[14px] price-nums inline-flex items-center justify-center transition-colors duration-150",
              token === safePage
                ? "bg-rose-600 border-rose-600 text-bg font-bold"
                : "bg-bg border-border text-text font-medium hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 cursor-pointer",
            )}
          >
            {toPersianDigits(token)}
          </button>
        ),
      )}

      <button
        type="button"
        disabled={safePage >= totalPages}
        aria-label="صفحه بعدی"
        onClick={() => onPageChange(safePage + 1)}
        className={cn(
          "h-11 px-3.5 rounded-pill border inline-flex items-center gap-1 text-[13px] font-medium transition-colors duration-150",
          safePage >= totalPages
            ? "bg-surface-2 border-border text-text-3 cursor-not-allowed"
            : "bg-bg border-border-strong text-text hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 cursor-pointer",
        )}
      >
        <span className="hidden sm:inline">بعدی</span>
        <ChevronLeft className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </nav>
  );
}
