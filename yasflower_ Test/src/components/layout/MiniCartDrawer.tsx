"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Flower2,
  Gift,
  Mail,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import { PriceBlock } from "@/components/commerce";
import {
  Badge,
  Button,
  EmptyState,
  IconButton,
  QuantityStepper,
  Sheet,
  Skeleton,
} from "@/components/ui";
import { useCartStore } from "@/features/cart/store";
import { getAvailabilityState } from "@/lib/availability";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/format";
import { calculateCartPricing } from "@/lib/pricing";
import { useHydrated } from "@/lib/use-hydrated";
import type {
  FlowerStemProduct,
  Product,
  StandardCartProductType,
  WrappingSet,
} from "@/types";

export interface MiniCartDrawerProps {
  products: Product[];
  wrappingSets: WrappingSet[];
}

function getStandardTypeLabel(type: StandardCartProductType): string {
  if (type === "ready_bouquet") return "دسته‌گل آماده · بسته‌بندی ثابت";
  if (type === "plush_toy") return "عروسک هدیه";
  return "کارت تبریک · متن پیش‌فرض";
}

function StandardThumbIcon({ type }: { type: StandardCartProductType }) {
  if (type === "plush_toy") {
    return <Gift className="w-6 h-6 text-rose-300" strokeWidth={1.5} aria-hidden="true" />;
  }
  if (type === "greeting_card") {
    return <Mail className="w-6 h-6 text-rose-300" strokeWidth={1.5} aria-hidden="true" />;
  }
  return <Flower2 className="w-6 h-6 text-rose-300" strokeWidth={1.5} aria-hidden="true" />;
}

export function MiniCartDrawer({ products, wrappingSets }: MiniCartDrawerProps) {
  const router = useRouter();
  const hydrated = useHydrated();

  const cart = useCartStore((s) => s.cart);
  const miniCartOpen = useCartStore((s) => s.miniCartOpen);
  const setMiniCartOpen = useCartStore((s) => s.setMiniCartOpen);
  const updateStandardItemQty = useCartStore((s) => s.updateStandardItemQty);
  const removeStandardItem = useCartStore((s) => s.removeStandardItem);
  const updateCustomFlowerQty = useCartStore((s) => s.updateCustomFlowerQty);
  const removeCustomFlower = useCartStore((s) => s.removeCustomFlower);
  const removeCustomBouquet = useCartStore((s) => s.removeCustomBouquet);

  const productMap = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products],
  );

  const pricing = useMemo(
    () =>
      calculateCartPricing({
        cart,
        products,
        wrappingSets,
        shippingOption: null,
      }),
    [cart, products, wrappingSets],
  );

  function navigateTo(href: string) {
    setMiniCartOpen(false);
    router.push(href);
  }

  const canCheckout =
    pricing.packaging.canProceedToCheckout &&
    pricing.availabilityIssues.length === 0;

  const hasContent = hydrated && !pricing.packaging.isEmpty;

  return (
    <Sheet
      open={miniCartOpen}
      onClose={() => setMiniCartOpen(false)}
      side="end"
      title="سبد خرید"
      footer={
        hasContent ? (
          <div className="space-y-3 pt-1">
            <div className="rounded-card bg-surface border border-border p-3.5 space-y-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="type-small font-bold text-text">جمع کل کالاها</span>
                <PriceBlock price={pricing.itemsSubtotal} size="md" />
              </div>
              <p className="type-caption text-text-3">
                هزینه ارسال بر اساس شهر مقصد در مرحله تسویه محاسبه می‌شود.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <Button
                variant="primary"
                size="md"
                fullWidth
                disabled={!canCheckout}
                onClick={() => navigateTo("/checkout")}
              >
                ادامه و ثبت سفارش
              </Button>
              <Button
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigateTo("/cart")}
              >
                مشاهده سبد خرید
              </Button>
            </div>
          </div>
        ) : undefined
      }
    >
      {!hydrated ? (
        <div className="space-y-3 py-2" aria-hidden="true">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 rounded-card border border-border p-3"
            >
              <Skeleton variant="rect" className="w-14 aspect-[4/5] h-auto rounded-xs shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton variant="text" className="w-4/5 h-4" />
                <Skeleton variant="text" className="w-1/2 h-3" />
                <Skeleton variant="text" className="w-24 h-4" />
              </div>
            </div>
          ))}
        </div>
      ) : pricing.packaging.isEmpty ? (
        <EmptyState
          icon={<ShoppingBag strokeWidth={1.75} />}
          title="سبد خرید شما خالی است"
          description="می‌توانید از دسته‌گل‌های آماده انتخاب کنید یا شاخه‌به‌شاخه دسته‌گل اختصاصی خودتان را بسازید."
          action={
            <div className="flex flex-col gap-2.5 w-full min-w-[220px]">
              <Button
                variant="primary"
                fullWidth
                onClick={() => navigateTo("/bouquets")}
              >
                دسته‌گل‌های آماده
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => navigateTo("/builder")}
              >
                ساخت دسته‌گل اختصاصی
              </Button>
            </div>
          }
          className="py-8"
        />
      ) : (
        <div className="space-y-4">
          {/* Q8: Greeting card standalone blocked notice */}
          {pricing.packaging.isCardOnlyViolation && pricing.packaging.blockingReasonFa ? (
            <div
              role="alert"
              className="rounded-input bg-danger-bg border border-danger p-3.5 space-y-2"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="w-5 h-5 text-danger shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p className="type-caption text-danger font-medium leading-relaxed">
                  {pricing.packaging.blockingReasonFa}
                </p>
              </div>
              <Link
                href="/bouquets"
                onClick={() => setMiniCartOpen(false)}
                className="inline-flex items-center text-[12px] font-bold text-danger underline underline-offset-4"
              >
                افزودن دسته‌گل یا عروسک
              </Link>
            </div>
          ) : null}

          {/* Availability issues */}
          {pricing.availabilityIssues.length > 0 ? (
            <div
              role="alert"
              className="rounded-input bg-danger-bg border border-danger p-3.5 space-y-1.5"
            >
              {pricing.availabilityIssues.map((issue) => (
                <p
                  key={`${issue.targetType}-${issue.refId}`}
                  className="type-caption text-danger leading-relaxed"
                >
                  <span className="font-bold">{issue.labelFa}:</span> {issue.reasonFa}
                </p>
              ))}
            </div>
          ) : null}

          {/* Standard items (ready bouquet / plush toy / greeting card) */}
          {pricing.standardItems.length > 0 ? (
            <div className="space-y-2.5">
              {pricing.standardItems.map((item) => {
                const product = productMap.get(item.productId);
                const img =
                  product && product.type !== "flower_stem"
                    ? product.images.find((i) => i.isPrimary && i.url) ??
                      product.images.find((i) => i.url)
                    : undefined;
                const maxQty =
                  product && product.type !== "flower_stem"
                    ? Math.max(1, getAvailabilityState(product).maxSelectableQuantity)
                    : item.quantity;

                return (
                  <div
                    key={item.cartItemId}
                    className="rounded-card border border-border bg-bg p-3 flex items-start gap-3"
                  >
                    <Link
                      href={product ? `/product/${product.slug}` : "/bouquets"}
                      onClick={() => setMiniCartOpen(false)}
                      className="relative w-14 aspect-[4/5] rounded-xs bg-surface overflow-hidden shrink-0 flex items-center justify-center"
                    >
                      {img?.url ? (
                        <Image
                          src={img.url}
                          alt={img.alt || item.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      ) : (
                        <StandardThumbIcon type={item.productType} />
                      )}
                    </Link>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div>
                        <h3 className="text-[13px] font-bold text-text line-clamp-2 leading-snug">
                          <Link
                            href={product ? `/product/${product.slug}` : "/bouquets"}
                            onClick={() => setMiniCartOpen(false)}
                            className="hover:text-rose-700 transition-colors"
                          >
                            {item.name}
                          </Link>
                        </h3>
                        <p className="text-[12px] text-text-3 mt-0.5">
                          {getStandardTypeLabel(item.productType)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                        <QuantityStepper
                          size="sm"
                          value={item.quantity}
                          min={1}
                          max={maxQty}
                          allowRemoveAtMin
                          aria-label={`تعداد ${item.name}`}
                          onChange={(next) =>
                            updateStandardItemQty(item.cartItemId, next)
                          }
                          onRemove={() => removeStandardItem(item.cartItemId)}
                        />
                        <PriceBlock price={item.lineSubtotal} size="sm" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}

          {/* Custom Bouquet Groups */}
          {pricing.customBouquets.map((group) => {
            const stemTotal = group.flowers.reduce((sum, f) => sum + f.quantity, 0);
            return (
              <div
                key={group.groupId}
                className="rounded-card border border-border overflow-hidden bg-bg"
              >
                <div className="bg-leaf-50 px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Sparkles
                      className="w-4 h-4 text-leaf-700 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="text-[13px] font-bold text-text truncate">
                      {group.label}
                    </span>
                    <Badge variant="leaf" className="shrink-0">
                      {toPersianDigits(stemTotal)} شاخه
                    </Badge>
                  </div>
                  <IconButton
                    aria-label={`حذف ${group.label}`}
                    variant="ghost"
                    size="sm"
                    icon={<Trash2 strokeWidth={1.75} />}
                    onClick={() => removeCustomBouquet(group.groupId)}
                    className="text-danger hover:bg-danger-bg hover:text-danger -me-1"
                  />
                </div>

                <div className="p-3 space-y-2.5">
                  {group.flowers.map((line) => {
                    const product = productMap.get(line.flowerId) as
                      | FlowerStemProduct
                      | undefined;
                    const color = product?.colors.find(
                      (c) => c.id === line.colorId,
                    );
                    const minQty = 1;
                    const maxQty =
                      product && color
                        ? Math.max(minQty, Math.min(product.maxQuantity, color.stock))
                        : line.quantity;

                    return (
                      <div
                        key={line.lineId}
                        className="flex flex-col gap-1.5 pb-2.5 border-b border-border last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className="w-3.5 h-3.5 rounded-pill border border-border-strong shrink-0"
                              style={{ backgroundColor: line.colorHex }}
                              aria-hidden="true"
                            />
                            <span className="text-[13px] font-medium text-text truncate">
                              {line.flowerName} ({line.colorName})
                            </span>
                          </div>
                          <PriceBlock price={line.lineSubtotal} size="sm" />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <QuantityStepper
                            size="sm"
                            value={line.quantity}
                            min={minQty}
                            max={maxQty}
                            allowRemoveAtMin
                            unitLabelFa="شاخه"
                            aria-label={`تعداد شاخه ${line.flowerName} ${line.colorName}`}
                            onChange={(next) =>
                              updateCustomFlowerQty(
                                group.groupId,
                                line.flowerId,
                                line.colorId,
                                next,
                              )
                            }
                            onRemove={() =>
                              removeCustomFlower(
                                group.groupId,
                                line.flowerId,
                                line.colorId,
                              )
                            }
                          />
                          <PriceBlock price={line.unitPrice} perStem size="sm" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Attached wrapping set (only on custom bouquet groups!) */}
                <div className="bg-surface px-3.5 py-2.5 flex items-center justify-between gap-2 text-[12px]">
                  <div className="flex items-center gap-2 min-w-0">
                    {!group.isFreeSimpleWrap && group.wrappingColorHex ? (
                      <span
                        className="w-3.5 h-3.5 rounded-pill border border-border-strong shrink-0"
                        style={{ backgroundColor: group.wrappingColorHex }}
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="text-text-2 truncate">{group.wrappingName}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={
                        group.isFreeSimpleWrap
                          ? "font-bold text-leaf-700"
                          : "font-bold text-text price-nums"
                      }
                    >
                      {formatToman(group.wrappingPrice, { zeroLabelFa: "رایگان" })}
                    </span>
                  </div>
                </div>

                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 border-t border-border">
                  <Link
                    href="/builder"
                    onClick={() => setMiniCartOpen(false)}
                    className="text-[12px] font-bold text-leaf-700 hover:underline underline-offset-4"
                  >
                    تغییر در سازنده
                  </Link>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[12px] text-text-3">جمع دسته‌گل:</span>
                    <PriceBlock price={group.groupSubtotal} size="sm" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Sheet>
  );
}
