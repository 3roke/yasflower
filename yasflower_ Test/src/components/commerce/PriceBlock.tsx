import { formatTomanParts } from "@/lib/format";
import type { Toman } from "@/types";
import { cn } from "@/components/ui";

export interface PriceBlockProps {
  price: Toman;
  compareAtPrice?: Toman;
  perStem?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const NUMBER_SIZE: Record<NonNullable<PriceBlockProps["size"]>, string> = {
  sm: "text-[14px]",
  md: "text-[15px] xl:text-[16px]",
  lg: "text-[22px] lg:text-[26px]",
};

const BLOCK_MIN_HEIGHT: Record<NonNullable<PriceBlockProps["size"]>, string> = {
  sm: "min-h-[1.25rem]",
  md: "min-h-[2.25rem]",
  lg: "min-h-[2.75rem]",
};

/**
 * Shared Toman price formatter display:
 * - Bold proportional Persian digits (`price-nums`, disabling YekanBakh wide `tnum`)
 * - Smaller «تومان» unit locked beside the number (no orphan line-breaks)
 * - Supports discount strikethrough, free («رایگان»), and «/ شاخه» per-stem label
 * - Consistent vertical alignment across cards with and without discounts
 */
export function PriceBlock({
  price,
  compareAtPrice,
  perStem = false,
  size = "md",
  className,
}: PriceBlockProps) {
  const hasDiscount =
    typeof compareAtPrice === "number" && compareAtPrice > price && price >= 0;
  const parts = formatTomanParts(price);
  const oldParts = hasDiscount ? formatTomanParts(compareAtPrice) : null;

  return (
    <div
      className={cn(
        "inline-flex flex-col items-start justify-end leading-tight min-w-0",
        BLOCK_MIN_HEIGHT[size],
        className,
      )}
    >
      {oldParts ? (
        <span className="text-[12px] text-text-3 line-through price-nums leading-[1.2] mb-0.5 whitespace-nowrap">
          {oldParts.number} {oldParts.unit}
        </span>
      ) : null}

      <div className="inline-flex items-baseline flex-wrap gap-x-1 gap-y-0.5">
        {price === 0 ? (
          <span
            className={cn(
              "font-bold text-leaf-700 leading-none whitespace-nowrap",
              NUMBER_SIZE[size],
            )}
          >
            رایگان
          </span>
        ) : (
          <span className="whitespace-nowrap inline-flex items-baseline gap-1">
            <span
              className={cn(
                "font-extrabold text-text price-nums leading-none",
                NUMBER_SIZE[size],
              )}
            >
              {parts.number}
            </span>
            <span className="text-[12px] font-medium text-text-2 leading-none">
              {parts.unit}
            </span>
          </span>
        )}
        {perStem ? (
          <span className="text-[12px] text-text-3 leading-none whitespace-nowrap">
            / شاخه
          </span>
        ) : null}
      </div>
    </div>
  );
}
