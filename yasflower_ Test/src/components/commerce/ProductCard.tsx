"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Clock,
  Flower2,
  Gift,
  Heart,
  Mail,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { Badge, cn } from "@/components/ui";
import { getAvailabilityState } from "@/lib/availability";
import { toPersianDigits } from "@/lib/digits";
import { formatDiscountPercent } from "@/lib/format";
import type {
  GreetingCardProduct,
  PlushToyProduct,
  ReadyBouquetProduct,
} from "@/types";
import { PriceBlock } from "./PriceBlock";

export type StandardCardProduct =
  | ReadyBouquetProduct
  | PlushToyProduct
  | GreetingCardProduct;

export type ProductCardLayout = "grid" | "rail" | "compact";

export interface ProductCardProps {
  product: StandardCardProduct;
  layout?: ProductCardLayout;
  occasionName?: string;
  href?: string;
  inCartQuantity?: number;
  wishlisted?: boolean;
  onAddToCart?: (product: StandardCardProduct) => void;
  onToggleWishlist?: (productId: string) => void;
  className?: string;
}

const PETAL_ANGLES = [0, 72, 144, 216, 288] as const;

function PlaceholderIcon({ type }: { type: StandardCardProduct["type"] }) {
  if (type === "plush_toy") {
    return <Gift className="w-10 h-10 text-rose-300" strokeWidth={1.5} aria-hidden="true" />;
  }
  if (type === "greeting_card") {
    return <Mail className="w-10 h-10 text-rose-300" strokeWidth={1.5} aria-hidden="true" />;
  }
  return <Flower2 className="w-10 h-10 text-rose-300" strokeWidth={1.5} aria-hidden="true" />;
}

function getCardBadge(product: StandardCardProduct, orderable: boolean, badgeKind: string) {
  if (!orderable) {
    return { variant: "neutral" as const, label: "ناموجود" };
  }
  const discount = formatDiscountPercent(product.price, product.compareAtPrice);
  if (discount) {
    return { variant: "discount" as const, label: `${discount} تخفیف` };
  }
  if (badgeKind === "limited") {
    return { variant: "warning" as const, label: "موجودی محدود" };
  }
  if (product.isNew) {
    return { variant: "rose" as const, label: "جدید" };
  }
  return null;
}

function getMetaLine(product: StandardCardProduct, occasionName?: string): string {
  if (product.type === "ready_bouquet") {
    return product.flowerContents.slice(0, 2).join("، ");
  }
  if (product.type === "plush_toy") {
    return product.sizeLabel;
  }
  return occasionName ? `مناسبت: ${occasionName}` : "کارت تبریک با متن آماده";
}

function CardInfoTray({
  product,
  occasionName,
}: {
  product: StandardCardProduct;
  occasionName?: string;
}) {
  return (
    <div
      className="product-card-tray hidden lg:block absolute inset-x-2 bottom-2 z-10 rounded-input bg-bg border border-border shadow-1 p-3 text-start space-y-2"
      aria-hidden="true"
    >
      {product.type === "ready_bouquet" ? (
        <>
          {product.flowerColors.length > 0 ? (
            <div className="tray-item tray-stagger-1 flex flex-wrap items-center gap-2">
              {product.flowerColors.slice(0, 3).map((dot) => (
                <span
                  key={dot.name}
                  className="inline-flex items-center gap-1.5 text-[12px] text-text leading-none"
                >
                  <span
                    className="w-3 h-3 rounded-pill border border-border-strong shrink-0"
                    style={{ backgroundColor: dot.hex }}
                  />
                  <span>{dot.name}</span>
                </span>
              ))}
            </div>
          ) : null}
          <div className="tray-item tray-stagger-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-text-2">
            {product.approxStemCount ? (
              <span>حدود {toPersianDigits(product.approxStemCount)} شاخه</span>
            ) : null}
            {product.dimensions ? <span>{product.dimensions}</span> : null}
          </div>
          {product.preparationTimeLabel ? (
            <div className="tray-item tray-stagger-3 inline-flex items-center gap-1 text-[12px] text-leaf-700 font-medium">
              <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span>آماده‌سازی: {product.preparationTimeLabel}</span>
            </div>
          ) : null}
        </>
      ) : product.type === "plush_toy" ? (
        <>
          <p className="tray-item tray-stagger-1 text-[12px] font-bold text-text leading-snug">
            {product.sizeLabel}
          </p>
          <p className="tray-item tray-stagger-2 text-[12px] text-text-2 leading-snug line-clamp-1">
            جنس: {product.material}
          </p>
          <p className="tray-item tray-stagger-3 text-[12px] text-leaf-700 font-medium">
            {product.stock > 0 ? "قابل سفارش تکی یا همراه گل" : "ناموجود"}
          </p>
        </>
      ) : (
        <>
          <p className="tray-item tray-stagger-1 text-[12px] text-text leading-relaxed line-clamp-2">
            «{product.predefinedMessage}»
          </p>
          <p className="tray-item tray-stagger-2 text-[12px] text-text-2">
            {occasionName ? `مناسبت: ${occasionName}` : "متن پیش‌فرض چاپ‌شده"}
          </p>
        </>
      )}
    </div>
  );
}

/**
 * Canonical storefront ProductCard (`ready_bouquet | plush_toy | greeting_card`).
 * Separate visual model from `FlowerCard`, sharing exact shell tokens.
 */
export function ProductCard({
  product,
  layout = "grid",
  occasionName,
  href,
  inCartQuantity = 0,
  wishlisted = false,
  onAddToCart,
  onToggleWishlist,
  className,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    };
  }, []);

  const availability = getAvailabilityState(product);
  const primaryImage =
    product.images.find((i) => i.isPrimary && i.url) ??
    product.images.find((i) => i.url);
  const secondaryImage = product.images.find(
    (i) => i.url && i.url !== primaryImage?.url,
  );
  const badge = getCardBadge(product, availability.orderable, availability.badgeKind);
  const metaLine = getMetaLine(product, occasionName);

  function handleAdd() {
    if (!availability.orderable || justAdded) return;
    onAddToCart?.(product);
    setJustAdded(true);
    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    addedTimerRef.current = setTimeout(() => setJustAdded(false), 1400);
  }

  function handleWishlist() {
    const next = !wishlisted;
    if (next) setBurstKey((k) => k + 1);
    onToggleWishlist?.(product.id);
  }

  const titleNode = href ? (
    <Link
      href={href}
      className="hover:text-rose-700 transition-colors focus-visible:text-rose-700 focus-visible:underline decoration-leaf-600 underline-offset-4 focus:outline-none"
    >
      {product.name}
    </Link>
  ) : (
    product.name
  );

  /* Compact horizontal layout for cart/PDP add-on suggestions */
  if (layout === "compact") {
    return (
      <article
        className={cn(
          "compact-card-shell group w-full flex items-center gap-3 rounded-card border bg-bg p-2.5",
          availability.orderable ? "cursor-pointer" : "cursor-default",
          className,
        )}
      >
        <div
          className={cn(
            "relative w-16 aspect-[4/5] rounded-xs bg-surface overflow-hidden shrink-0 flex items-center justify-center",
            !availability.orderable && "opacity-60",
          )}
        >
          {primaryImage?.url ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt || product.name}
              fill
              sizes="64px"
              className="compact-card-thumb object-cover"
            />
          ) : (
            <PlaceholderIcon type={product.type} />
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="text-[13px] font-bold text-text line-clamp-2 leading-snug transition-colors duration-200 group-hover:text-rose-700">
            {titleNode}
          </h3>
          <p className="text-[12px] text-text-3 truncate">{metaLine}</p>
          <PriceBlock
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            size="sm"
            className="min-w-0"
          />
        </div>

        <button
          type="button"
          disabled={!availability.orderable}
          aria-label={availability.orderable ? `افزودن ${product.name} به سبد` : "ناموجود"}
          onClick={handleAdd}
          className={cn(
            "compact-card-add w-11 h-11 rounded-pill inline-flex items-center justify-center shrink-0",
            !availability.orderable
              ? "bg-surface-2 text-text-3 cursor-not-allowed"
              : justAdded
                ? "bg-leaf-700 text-bg cursor-pointer"
                : "active:scale-95 cursor-pointer",
          )}
        >
          {justAdded ? (
            <Check className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
          ) : (
            <Plus className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "product-card-shell group w-full h-full rounded-card border bg-bg p-2 flex flex-col",
        className,
      )}
    >
      {/* 4:5 Image Frame */}
      <div className="relative aspect-[4/5] rounded-input bg-surface overflow-hidden shrink-0">
        {primaryImage?.url ? (
          <>
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt || product.name}
              fill
              sizes="(max-width: 519px) 92vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
              className={cn(
                "product-card-img-primary object-cover",
                !availability.orderable && "opacity-60",
              )}
            />
            {secondaryImage?.url ? (
              <Image
                src={secondaryImage.url}
                alt={secondaryImage.alt || product.name}
                fill
                sizes="(max-width: 519px) 92vw, (max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
                className={cn(
                  "product-card-img-secondary object-cover",
                  !availability.orderable && "opacity-60",
                )}
              />
            ) : null}
          </>
        ) : (
          <div
            className={cn(
              "w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center",
              !availability.orderable && "opacity-60",
            )}
          >
            <PlaceholderIcon type={product.type} />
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

        {/* Desktop hover/focus-within solid white info tray (hidden on mobile/touch) */}
        <CardInfoTray product={product} occasionName={occasionName} />
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col px-1.5 pt-3 pb-1 min-w-0">
        <h3 className="text-[14px] lg:text-[15px] font-bold text-text leading-[1.45] line-clamp-2 min-h-[2.8em] transition-colors duration-200 group-hover:text-rose-700">
          {titleNode}
        </h3>

        <p className="text-[12px] text-text-2 truncate mt-1 min-h-[1.35em]">
          {metaLine}
        </p>

        {/* Q4: Low-stock notice shown ONLY when 1 <= stock < 5 */}
        {availability.orderable && availability.lowStockNoticeFa ? (
          <p className="text-[12px] text-warning font-medium mt-1 truncate">
            {availability.lowStockNoticeFa}
          </p>
        ) : null}

        {/* Bottom aligned PriceBlock + expanding Add button */}
        <div className="mt-auto pt-3 flex items-end justify-between gap-2 min-w-0">
          <PriceBlock
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            size="md"
            className="min-w-0"
          />

          <button
            type="button"
            disabled={!availability.orderable}
            aria-label={
              !availability.orderable
                ? "ناموجود"
                : `افزودن ${product.name} به سبد خرید`
            }
            onClick={handleAdd}
            className={cn(
              "product-card-add-expand relative h-11 min-w-11 px-2.5 rounded-pill inline-flex items-center justify-center shrink-0 transition-[background-color,color,transform] duration-200",
              !availability.orderable
                ? "bg-surface-2 text-text-3 cursor-not-allowed"
                : justAdded
                  ? "bg-leaf-700 text-bg cursor-pointer"
                  : inCartQuantity > 0
                    ? "bg-rose-600 text-bg hover:bg-rose-700 active:scale-95 cursor-pointer"
                    : "bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-bg active:scale-95 cursor-pointer",
            )}
          >
            {justAdded ? (
              <>
                <Check className="w-5 h-5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span className="text-[12px] font-bold ms-1.5 whitespace-nowrap">
                  اضافه شد
                </span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="product-card-add-label text-[12px] font-bold whitespace-nowrap">
                  {inCartQuantity > 0
                    ? `در سبد (${toPersianDigits(inCartQuantity)})`
                    : "افزودن به سبد"}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
