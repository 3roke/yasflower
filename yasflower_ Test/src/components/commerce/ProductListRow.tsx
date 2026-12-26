"use client";

import Image from "next/image";
import Link from "next/link";
import { Flower2, Gift, Mail, Plus, ShoppingBag } from "lucide-react";
import { Badge, cn } from "@/components/ui";
import {
  getAvailabilityState,
  getEffectiveFlowerStemPrice,
  isColorAvailable,
} from "@/lib/availability";
import { toPersianDigits } from "@/lib/digits";
import { formatDiscountPercent } from "@/lib/format";
import type {
  FlowerColorVariant,
  FlowerStemProduct,
  Product,
} from "@/types";
import { PriceBlock } from "./PriceBlock";
import type { StandardCardProduct } from "./ProductCard";

export interface ProductListRowProps {
  product: Product;
  href: string;
  occasionName?: string;
  inCartQuantity?: number;
  selectedColorId?: string;
  colorQuantities?: Record<string, number>;
  onAddStandard?: (product: StandardCardProduct) => void;
  onAddStem?: (flower: FlowerStemProduct, color: FlowerColorVariant) => void;
  className?: string;
}

function PlaceholderIcon({ type }: { type: Product["type"] }) {
  if (type === "plush_toy") {
    return <Gift className="w-7 h-7 text-rose-300" strokeWidth={1.5} aria-hidden="true" />;
  }
  if (type === "greeting_card") {
    return <Mail className="w-7 h-7 text-rose-300" strokeWidth={1.5} aria-hidden="true" />;
  }
  return (
    <Flower2
      className={cn(
        "w-7 h-7",
        type === "flower_stem" ? "text-leaf-300" : "text-rose-300",
      )}
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
}

/**
 * Borderless horizontal product list row strictly for mobile (`<768px`)
 * category, occasion, and search listing pages.
 * Zero card box or background fill — parent renders hairline `divide-y divide-border`.
 */
export function ProductListRow({
  product,
  href,
  occasionName,
  inCartQuantity = 0,
  selectedColorId,
  colorQuantities,
  onAddStandard,
  onAddStem,
  className,
}: ProductListRowProps) {
  const isStem = product.type === "flower_stem";
  const activeColors = isStem
    ? product.colors.filter((c) => c.active)
    : [];
  const summaryColors = isStem
    ? activeColors.length > 0
      ? activeColors
      : product.colors
    : [];
  const targetColor = isStem
    ? summaryColors.find((c) => c.id === selectedColorId && isColorAvailable(c)) ??
      summaryColors.find(isColorAvailable) ??
      summaryColors[0]
    : undefined;

  const availability = isStem
    ? getAvailabilityState(product)
    : getAvailabilityState(product);
  const price = isStem
    ? getEffectiveFlowerStemPrice(product, targetColor)
    : product.price;
  const compareAtPrice = isStem
    ? product.compareAtPricePerStem
    : product.compareAtPrice;
  const discount = formatDiscountPercent(price, compareAtPrice);

  const primaryImage = isStem
    ? targetColor?.imageUrl ??
      product.images.find((i) => i.isPrimary && i.url)?.url ??
      product.images.find((i) => i.url)?.url ??
      null
    : product.images.find((i) => i.isPrimary && i.url)?.url ??
      product.images.find((i) => i.url)?.url ??
      null;

  const totalStemQty = isStem
    ? colorQuantities
      ? Object.values(colorQuantities).reduce((sum, n) => sum + n, 0)
      : inCartQuantity
    : inCartQuantity;

  const canAdd = isStem
    ? Boolean(targetColor && isColorAvailable(targetColor))
    : availability.orderable;

  const badge = !availability.orderable
    ? { variant: "neutral" as const, label: "ناموجود" }
    : discount
      ? { variant: "discount" as const, label: discount }
      : null;

  function handleAdd() {
    if (!canAdd) return;
    if (isStem) {
      if (targetColor) onAddStem?.(product, targetColor);
      return;
    }
    onAddStandard?.(product);
  }

  return (
    <article className={cn("py-4 flex items-stretch gap-3.5 min-w-0", className)}>
      {/* Start (right): clean 4:5 thumbnail */}
      <Link
        href={href}
        aria-label={product.name}
        className="relative w-[104px] sm:w-[116px] aspect-[4/5] rounded-input bg-surface overflow-hidden shrink-0 flex items-center justify-center focus-visible:ring-2 focus-visible:ring-leaf-600 focus-visible:ring-offset-2"
      >
        {primaryImage ? (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="116px"
            className={cn(
              "object-cover",
              !availability.orderable && "opacity-60",
            )}
          />
        ) : (
          <div
            className={cn(
              "w-full h-full flex items-center justify-center",
              !availability.orderable && "opacity-60",
            )}
          >
            <PlaceholderIcon type={product.type} />
          </div>
        )}

        {badge ? (
          <div className="absolute top-1.5 start-1.5 z-10">
            <Badge variant={badge.variant} className="shadow-1">
              {badge.label}
            </Badge>
          </div>
        ) : null}
      </Link>

      {/* End (left): essential info + aligned price & quick-add */}
      <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5">
        <div className="space-y-1.5 min-w-0">
          <h3 className="text-[14px] font-bold text-text leading-[1.45] line-clamp-2">
            <Link
              href={href}
              className="hover:text-rose-700 transition-colors focus-visible:text-rose-700 focus-visible:underline decoration-leaf-600 underline-offset-4 focus:outline-none"
            >
              {product.name}
            </Link>
          </h3>

          {/* Concise single-line meta */}
          {isStem ? (
            summaryColors.length > 0 ? (
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
                  {summaryColors.slice(0, 4).map((c) => (
                    <span
                      key={c.id}
                      className="w-2.5 h-2.5 rounded-pill border border-border-strong shrink-0"
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </span>
                <span className="text-[12px] text-text-2 truncate">
                  {summaryColors.length === 1 && summaryColors[0]
                    ? `رنگ: ${summaryColors[0].name}`
                    : `در ${toPersianDigits(summaryColors.length)} رنگ`}
                </span>
              </div>
            ) : null
          ) : (
            <p className="text-[12px] text-text-2 truncate">
              {product.type === "ready_bouquet"
                ? product.flowerContents.slice(0, 2).join("، ")
                : product.type === "plush_toy"
                  ? product.sizeLabel
                  : occasionName
                    ? `مناسبت: ${occasionName}`
                    : "کارت تبریک با متن آماده"}
            </p>
          )}

          {/* Q4: Low-stock notice ONLY when 1 <= stock < 5 */}
          {availability.orderable && availability.lowStockNoticeFa ? (
            <p className="text-[12px] text-warning font-medium truncate">
              {availability.lowStockNoticeFa}
            </p>
          ) : null}
        </div>

        {/* Bottom row: price + single 44px tactile quick-add */}
        <div className="pt-2.5 flex items-end justify-between gap-2 min-w-0">
          <PriceBlock
            price={price}
            compareAtPrice={compareAtPrice}
            perStem={isStem}
            size="md"
            className="min-w-0"
          />

          <button
            type="button"
            disabled={!canAdd}
            aria-label={
              !canAdd
                ? "ناموجود"
                : isStem
                  ? `افزودن ${product.name} به دسته‌گل`
                  : `افزودن ${product.name} به سبد خرید`
            }
            onClick={handleAdd}
            className={cn(
              "relative w-11 h-11 rounded-pill inline-flex items-center justify-center shrink-0 transition-[background-color,color,transform] duration-150",
              !canAdd
                ? "bg-surface-2 text-text-3 cursor-not-allowed"
                : isStem
                  ? totalStemQty > 0
                    ? "bg-leaf-700 text-bg active:scale-95 cursor-pointer"
                    : "bg-leaf-100 text-leaf-700 hover:bg-leaf-700 hover:text-bg active:scale-95 cursor-pointer"
                  : totalStemQty > 0
                    ? "bg-rose-600 text-bg active:scale-95 cursor-pointer"
                    : "bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-bg active:scale-95 cursor-pointer",
            )}
          >
            {isStem ? (
              <Plus className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <ShoppingBag className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
            {totalStemQty > 0 ? (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -top-1.5 -start-1.5 min-w-5 h-5 px-1 rounded-pill text-[12px] font-bold leading-none inline-flex items-center justify-center price-nums border-2 border-bg",
                  isStem ? "bg-rose-600 text-bg" : "bg-leaf-700 text-bg",
                )}
              >
                {toPersianDigits(totalStemQty)}
              </span>
            ) : null}
          </button>
        </div>
      </div>
    </article>
  );
}
