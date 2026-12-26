"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Flower2, Heart, Minus, Plus, Trash2 } from "lucide-react";
import { Badge, cn } from "@/components/ui";
import {
  getAvailabilityState,
  getEffectiveFlowerStemPrice,
  isColorAvailable,
} from "@/lib/availability";
import { toPersianDigits } from "@/lib/digits";
import { formatDiscountPercent } from "@/lib/format";
import type { FlowerColorVariant, FlowerStemProduct } from "@/types";
import { PriceBlock } from "./PriceBlock";

export interface FlowerCardProps {
  flower: FlowerStemProduct;
  layout?: "grid" | "rail";
  selectedColorId?: string;
  /** Legacy scalar quantity for the currently locked colour. */
  quantityInBouquet?: number;
  /** Preferred per-colour bouquet quantities keyed by `colorId` (keeps every colour's count visible on hover). */
  colorQuantities?: Record<string, number>;
  wishlisted?: boolean;
  href?: string;
  onSelectColor?: (flowerId: string, colorId: string) => void;
  onAddStem?: (flower: FlowerStemProduct, color: FlowerColorVariant) => void;
  onChangeQuantity?: (
    flower: FlowerStemProduct,
    color: FlowerColorVariant,
    nextQty: number,
  ) => void;
  onRemoveStem?: (flower: FlowerStemProduct, color: FlowerColorVariant) => void;
  onToggleWishlist?: (flowerId: string) => void;
  className?: string;
}

const PETAL_ANGLES = [0, 72, 144, 216, 288] as const;

/**
 * Canonical FlowerCard for individual stems (`flower_stem`).
 * Shares shell tokens with `ProductCard` with a dedicated colour-preview
 * desktop hover model, clean non-interactive mobile colour summary,
 * and zero-overflow footer layouts on both mobile and desktop.
 */
export function FlowerCard({
  flower,
  selectedColorId,
  quantityInBouquet = 0,
  colorQuantities,
  wishlisted = false,
  href,
  onSelectColor,
  onAddStem,
  onChangeQuantity,
  onRemoveStem,
  onToggleWishlist,
  className,
}: FlowerCardProps) {
  const activeColors = flower.colors.filter((c) => c.active);
  const summaryColors = activeColors.length > 0 ? activeColors : flower.colors;
  const firstAvailable = summaryColors.find(isColorAvailable) ?? summaryColors[0];

  const [internalColorId, setInternalColorId] = useState<string>(
    selectedColorId ?? firstAvailable?.id ?? "",
  );
  const [hoveredColorId, setHoveredColorId] = useState<string | null>(null);
  const [hasPickedColor, setHasPickedColor] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const lockedColorId = selectedColorId ?? internalColorId;
  const lockedColor =
    summaryColors.find((c) => c.id === lockedColorId) ?? firstAvailable;
  const displayColor =
    (hoveredColorId
      ? summaryColors.find((c) => c.id === hoveredColorId)
      : undefined) ?? lockedColor;

  const overallAvailability = getAvailabilityState(flower);
  const colorAvailability = displayColor
    ? getAvailabilityState(flower, displayColor.id)
    : overallAvailability;
  const lockedColorAvailability = lockedColor
    ? getAvailabilityState(flower, lockedColor.id)
    : overallAvailability;
  const canOrderColor = Boolean(displayColor && isColorAvailable(displayColor));
  const canOrderLockedColor = Boolean(lockedColor && isColorAvailable(lockedColor));

  const stemPrice = getEffectiveFlowerStemPrice(flower, displayColor);
  const discount = formatDiscountPercent(stemPrice, flower.compareAtPricePerStem);

  const fallbackImg =
    flower.images.find((i) => i.isPrimary && i.url)?.url ??
    flower.images.find((i) => i.url)?.url ??
    null;
  const activeImageUrl = displayColor?.imageUrl ?? fallbackImg;

  // Unique image URLs across colour variants so hover crossfade feels instant & smooth
  const crossfadeUrls = Array.from(
    new Set(
      [fallbackImg, ...summaryColors.map((c) => c.imageUrl)].filter(
        (u): u is string => Boolean(u),
      ),
    ),
  );

  function getColorQty(colorId: string): number {
    if (colorQuantities) {
      return colorQuantities[colorId] ?? 0;
    }
    return colorId === lockedColor?.id ? quantityInBouquet : 0;
  }

  const lockedQty = lockedColor ? getColorQty(lockedColor.id) : 0;
  const displayQty = displayColor ? getColorQty(displayColor.id) : 0;
  const totalInBouquet = colorQuantities
    ? Object.values(colorQuantities).reduce((sum, n) => sum + n, 0)
    : quantityInBouquet;

  function selectColor(colorId: string) {
    setInternalColorId(colorId);
    setHasPickedColor(true);
    onSelectColor?.(flower.id, colorId);
  }

  function handleWishlist() {
    if (!wishlisted) setBurstKey((k) => k + 1);
    onToggleWishlist?.(flower.id);
  }

  function handleMobileAction() {
    if (!lockedColor || !canOrderLockedColor) return;
    if (lockedQty > 0) {
      if (onChangeQuantity) {
        const nextQty = Math.min(
          lockedColorAvailability.maxSelectableQuantity,
          lockedQty + 1,
        );
        if (nextQty > lockedQty) {
          onChangeQuantity(flower, lockedColor, nextQty);
        }
      } else {
        onAddStem?.(flower, lockedColor);
      }
      return;
    }
    onAddStem?.(flower, lockedColor);
  }

  const badge = !overallAvailability.orderable
    ? {
        variant: "neutral" as const,
        label: overallAvailability.badgeLabelFa,
      }
    : discount
      ? { variant: "discount" as const, label: `${discount} تخفیف` }
      : colorAvailability.badgeKind === "limited"
        ? { variant: "warning" as const, label: "موجودی محدود" }
        : flower.isNew
          ? { variant: "rose" as const, label: "جدید" }
          : null;

  const titleNode = href ? (
    <Link
      href={href}
      className="hover:text-rose-700 transition-colors focus-visible:text-rose-700 focus-visible:underline decoration-leaf-600 underline-offset-4 focus:outline-none"
    >
      {flower.name}
    </Link>
  ) : (
    flower.name
  );

  const summaryDots = summaryColors.slice(0, 4);
  const isSingleColor = summaryColors.length === 1;
  const singleColor = isSingleColor ? summaryColors[0] : null;
  const showDesktopActiveColor = Boolean(
    hoveredColorId || hasPickedColor || displayQty > 0,
  );
  const inlineLowStockText =
    canOrderColor && displayColor && colorAvailability.lowStockNoticeFa
      ? `${toPersianDigits(displayColor.stock)} شاخه مانده`
      : null;

  return (
    <article
      onMouseLeave={() => setHoveredColorId(null)}
      className={cn(
        "product-card-shell group w-full h-full rounded-card border bg-bg p-2 flex flex-col",
        className,
      )}
    >
      {/* 4:5 Image Frame with colour-crossfade & gentle ~2° tilt on hover */}
      <div className="relative aspect-[4/5] rounded-input bg-surface overflow-hidden shrink-0">
        {crossfadeUrls.length > 0 ? (
          crossfadeUrls.map((url) => {
            const isShown = url === activeImageUrl;
            return (
              <Image
                key={url}
                src={url}
                alt={`${flower.name}${displayColor ? ` - ${displayColor.name}` : ""}`}
                fill
                sizes="(max-width: 519px) 92vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
                className={cn(
                  "flower-card-img object-cover",
                  isShown
                    ? overallAvailability.orderable
                      ? "opacity-100"
                      : "opacity-60"
                    : "opacity-0 pointer-events-none",
                )}
              />
            );
          })
        ) : (
          <div
            className={cn(
              "w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center",
              !overallAvailability.orderable && "opacity-60",
            )}
          >
            <Flower2 className="w-10 h-10 text-leaf-300" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-[12px] text-text-3">بدون تصویر</span>
          </div>
        )}

        {/* Single badge at top-start */}
        {badge ? (
          <div className="absolute top-2.5 start-2.5 z-10 max-w-[calc(100%-20px)] lg:max-w-[calc(100%-64px)]">
            <Badge variant={badge.variant} className="shadow-1">
              {badge.label}
            </Badge>
          </div>
        ) : null}

        {/* Wishlist IconButton: desktop-only, hidden at rest until hover/focus-within (unless wishlisted) */}
        <button
          type="button"
          aria-label={wishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          aria-pressed={wishlisted}
          onClick={handleWishlist}
          className={cn(
            "product-card-wishlist hidden lg:inline-flex absolute top-2 end-2 z-10 w-11 h-11 rounded-pill bg-bg border border-border shadow-1 items-center justify-center cursor-pointer hover:border-border-strong",
            wishlisted
              ? "is-wishlisted text-rose-600"
              : "text-text-2 hover:text-rose-600",
          )}
        >
          <Heart
            className="w-5 h-5"
            strokeWidth={1.75}
            fill={wishlisted ? "currentColor" : "none"}
            aria-hidden="true"
          />
          {burstKey > 0 && wishlisted ? (
            <span key={burstKey} aria-hidden="true" className="pointer-events-none absolute inset-0">
              {PETAL_ANGLES.map((angle, i) => (
                <span
                  key={angle}
                  className={cn(
                    "wishlist-petal",
                    i % 2 === 0 ? "bg-rose-500" : "bg-rose-300",
                  )}
                  style={{ ["--petal-angle" as string]: `${angle}deg` }}
                />
              ))}
            </span>
          ) : null}
        </button>

        {/* Desktop hover/focus colour swatch tray with live photo preview (hidden on mobile/touch) */}
        {summaryColors.length > 0 ? (
          <div
            className="product-card-tray hidden lg:block absolute inset-x-2 bottom-2 z-10 rounded-input bg-bg border border-border shadow-1 p-2.5"
            onMouseLeave={() => setHoveredColorId(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setHoveredColorId(null);
              }
            }}
          >
            <div className="tray-item tray-stagger-1 flex items-center justify-between gap-2 mb-2 px-0.5 min-w-0">
              <span className="text-[12px] font-bold text-text truncate">
                رنگ: {displayColor?.name ?? "—"}
              </span>
              {displayQty > 0 ? (
                <span className="text-[12px] font-bold text-leaf-700 shrink-0 whitespace-nowrap price-nums">
                  در سبد: {toPersianDigits(displayQty)} شاخه
                </span>
              ) : displayColor && !isColorAvailable(displayColor) ? (
                <span className="text-[12px] text-text-3 shrink-0 whitespace-nowrap">
                  ناموجود
                </span>
              ) : inlineLowStockText ? (
                <span className="text-[12px] font-medium text-warning shrink-0 whitespace-nowrap price-nums">
                  {inlineLowStockText}
                </span>
              ) : null}
            </div>
            <div className="tray-item tray-stagger-2 flex flex-wrap gap-1.5">
              {summaryColors.map((color) => {
                const available = isColorAvailable(color);
                const isSelected = lockedColor?.id === color.id;
                const colorQty = getColorQty(color.id);
                return (
                  <button
                    key={color.id}
                    type="button"
                    disabled={!available}
                    title={
                      !available
                        ? `${color.name} (ناموجود)`
                        : colorQty > 0
                          ? `${color.name} (${toPersianDigits(colorQty)} شاخه در دسته‌گل)`
                          : color.name
                    }
                    aria-label={
                      !available
                        ? `رنگ ${color.name} ناموجود`
                        : colorQty > 0
                          ? `انتخاب رنگ ${color.name}، ${toPersianDigits(colorQty)} شاخه در دسته‌گل`
                          : `انتخاب رنگ ${color.name}`
                    }
                    aria-pressed={isSelected}
                    onMouseEnter={() => {
                      if (available) setHoveredColorId(color.id);
                    }}
                    onFocus={() => {
                      if (available) setHoveredColorId(color.id);
                    }}
                    onClick={() => selectColor(color.id)}
                    className={cn(
                      "relative w-7 h-7 rounded-pill border border-border-strong shrink-0 transition-transform",
                      available
                        ? "cursor-pointer hover:scale-110"
                        : "opacity-50 cursor-not-allowed overflow-hidden",
                      isSelected && available && "ring-2 ring-leaf-700 ring-offset-1",
                    )}
                    style={{ backgroundColor: color.hex }}
                  >
                    {!available ? (
                      <svg viewBox="0 0 28 28" className="w-full h-full block rounded-pill" fill="none" aria-hidden="true">
                        <line x1="5" y1="23" x2="23" y2="5" stroke="var(--bg)" strokeWidth="3.5" strokeLinecap="round" />
                        <line x1="5" y1="23" x2="23" y2="5" stroke="var(--text)" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    ) : colorQty > 0 ? (
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 -start-0.5 w-2.5 h-2.5 rounded-pill bg-leaf-700 border-[1.5px] border-bg"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col px-1.5 pt-3 pb-1 min-w-0">
        <h3 className="text-[14px] lg:text-[15px] font-bold text-text leading-[1.45] line-clamp-2 min-h-[1.45em] transition-colors duration-200 group-hover:text-rose-700">
          {titleNode}
        </h3>

        {/* Mobile (< 1024px): calm, non-interactive colour summary row (static 10px dots + count/label) */}
        {summaryColors.length > 0 ? (
          <div className="mt-1.5 flex lg:hidden items-center gap-1.5 min-h-[1.35em] min-w-0">
            <span className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
              {summaryDots.map((color) => (
                <span
                  key={color.id}
                  className="w-2.5 h-2.5 rounded-pill border border-border-strong shrink-0"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </span>
            <span className="text-[12px] text-text-2 truncate">
              {isSingleColor && singleColor
                ? `رنگ: ${singleColor.name}`
                : `در ${toPersianDigits(summaryColors.length)} رنگ`}
            </span>
          </div>
        ) : null}

        {/* Desktop (>= 1024px): single fixed-height row — active colour + inline low-stock notice (0px jump!) */}
        {summaryColors.length > 0 ? (
          <div className="mt-1.5 hidden lg:flex items-center justify-between gap-2 min-h-[1.35em] min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              {isSingleColor && singleColor ? (
                <>
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-pill border border-border-strong shrink-0"
                    style={{ backgroundColor: singleColor.hex }}
                  />
                  <span className="text-[12px] text-text-2 truncate">
                    رنگ: <span className="font-medium text-text">{singleColor.name}</span>
                  </span>
                </>
              ) : showDesktopActiveColor && displayColor ? (
                <>
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-pill border border-border-strong shrink-0"
                    style={{ backgroundColor: displayColor.hex }}
                  />
                  <span className="text-[12px] text-text-2 truncate">
                    رنگ: <span className="font-medium text-text">{displayColor.name}</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1 shrink-0" aria-hidden="true">
                    {summaryDots.map((color) => (
                      <span
                        key={color.id}
                        className="w-2.5 h-2.5 rounded-pill border border-border-strong shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </span>
                  <span className="text-[12px] text-text-2 truncate">
                    در {toPersianDigits(summaryColors.length)} رنگ
                  </span>
                </>
              )}
            </div>

            {inlineLowStockText ? (
              <span className="text-[12px] font-medium text-warning shrink-0 whitespace-nowrap price-nums">
                {inlineLowStockText}
              </span>
            ) : null}
          </div>
        ) : null}

        {/* Mobile (< 1024px) footer: PriceBlock + single crisp 44px tactile leaf button (ZERO stepper overflow) */}
        <div className="mt-auto pt-3 flex lg:hidden items-end justify-between gap-2 min-w-0 min-h-[56px]">
          <PriceBlock
            price={stemPrice}
            compareAtPrice={flower.compareAtPricePerStem}
            perStem
            size="md"
            className="min-w-0"
          />

          {href && !onAddStem ? (
            <Link
              href={href}
              aria-label={`مشاهده و افزودن ${flower.name}`}
              className={cn(
                "relative w-11 h-11 rounded-pill inline-flex items-center justify-center shrink-0 transition-[background-color,color,transform] duration-200",
                !canOrderLockedColor || !lockedColor
                  ? "bg-surface-2 text-text-3 pointer-events-none"
                  : totalInBouquet > 0
                    ? "bg-leaf-700 text-bg active:scale-95"
                    : "bg-leaf-100 text-leaf-700 active:scale-95",
              )}
            >
              <Plus className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              {totalInBouquet > 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 -start-1.5 min-w-5 h-5 px-1 rounded-pill bg-rose-600 text-bg text-[12px] font-bold leading-none inline-flex items-center justify-center price-nums border-2 border-bg"
                >
                  {toPersianDigits(totalInBouquet)}
                </span>
              ) : null}
            </Link>
          ) : (
            <button
              type="button"
              disabled={!canOrderLockedColor || !lockedColor}
              aria-label={
                !canOrderLockedColor
                  ? "ناموجود"
                  : totalInBouquet > 0
                    ? `افزودن شاخه بیشتر از ${flower.name} (${toPersianDigits(totalInBouquet)} در دسته‌گل)`
                    : `افزودن ${flower.name} به دسته‌گل`
              }
              onClick={handleMobileAction}
              className={cn(
                "relative w-11 h-11 rounded-pill inline-flex items-center justify-center shrink-0 transition-[background-color,color,transform] duration-200",
                !canOrderLockedColor || !lockedColor
                  ? "bg-surface-2 text-text-3 cursor-not-allowed"
                  : totalInBouquet > 0
                    ? "bg-leaf-700 text-bg active:scale-95 cursor-pointer"
                    : "bg-leaf-100 text-leaf-700 hover:bg-leaf-700 hover:text-bg active:scale-95 cursor-pointer",
              )}
            >
              <Plus className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              {totalInBouquet > 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 -start-1.5 min-w-5 h-5 px-1 rounded-pill bg-rose-600 text-bg text-[12px] font-bold leading-none inline-flex items-center justify-center price-nums border-2 border-bg"
                >
                  {toPersianDigits(totalInBouquet)}
                </span>
              ) : null}
            </button>
          )}
        </div>

        {/* Desktop (>= 1024px) footer: strictly single fixed-height row — ZERO jump when hovering ordered vs unordered colours */}
        <div className="mt-auto pt-3 hidden lg:flex items-end justify-between gap-2 min-w-0 min-h-[56px]">
          <PriceBlock
            price={stemPrice}
            compareAtPrice={flower.compareAtPricePerStem}
            perStem
            size="md"
            className="min-w-0"
          />

          {displayQty > 0 && displayColor && canOrderColor ? (
            <div
              role="group"
              aria-label={`تعداد شاخه ${flower.name} (${displayColor.name})`}
              className="h-11 rounded-pill border border-leaf-300 bg-leaf-50 inline-flex items-center shrink-0"
            >
              <button
                type="button"
                disabled={displayQty >= colorAvailability.maxSelectableQuantity}
                aria-label="افزایش تعداد"
                onClick={() => {
                  selectColor(displayColor.id);
                  const next = Math.min(
                    colorAvailability.maxSelectableQuantity,
                    displayQty + 1,
                  );
                  if (next > displayQty) {
                    onChangeQuantity?.(flower, displayColor, next);
                  }
                }}
                className={cn(
                  "w-8 h-full rounded-pill inline-flex items-center justify-center transition-colors",
                  displayQty >= colorAvailability.maxSelectableQuantity
                    ? "text-text-3 cursor-not-allowed"
                    : "text-leaf-800 hover:bg-leaf-100 cursor-pointer",
                )}
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
              </button>

              <span className="min-w-6 text-center text-[13px] font-extrabold text-leaf-800 price-nums select-none">
                {toPersianDigits(displayQty)}
              </span>

              <button
                type="button"
                aria-label={
                  displayQty <= 1
                    ? "حذف این رنگ از دسته‌گل"
                    : "کاهش تعداد"
                }
                onClick={() => {
                  selectColor(displayColor.id);
                  if (displayQty <= 1) {
                    onRemoveStem?.(flower, displayColor);
                  } else {
                    onChangeQuantity?.(flower, displayColor, displayQty - 1);
                  }
                }}
                className={cn(
                  "w-8 h-full rounded-pill inline-flex items-center justify-center transition-colors cursor-pointer",
                  displayQty <= 1
                    ? "text-danger hover:bg-danger-bg"
                    : "text-leaf-800 hover:bg-leaf-100",
                )}
              >
                {displayQty <= 1 ? (
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.9} aria-hidden="true" />
                ) : (
                  <Minus className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
                )}
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={!canOrderColor || !displayColor}
              aria-label={
                canOrderColor && displayColor
                  ? `افزودن ${flower.name} (${displayColor.name}) به دسته‌گل`
                  : "ناموجود"
              }
              onClick={() => {
                if (displayColor && canOrderColor) {
                  selectColor(displayColor.id);
                  onAddStem?.(flower, displayColor);
                }
              }}
              className={cn(
                "product-card-add-expand relative h-11 min-w-11 px-2.5 rounded-pill inline-flex items-center justify-center shrink-0 transition-[background-color,color,transform] duration-200",
                !canOrderColor || !displayColor
                  ? "bg-surface-2 text-text-3 cursor-not-allowed"
                  : "bg-leaf-100 text-leaf-700 hover:bg-leaf-700 hover:text-bg active:scale-95 cursor-pointer",
              )}
            >
              <Plus className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span className="product-card-add-label text-[12px] font-bold whitespace-nowrap">
                افزودن شاخه
              </span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
