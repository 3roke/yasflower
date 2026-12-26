import { businessConfig } from "@/config/business";
import type {
  AvailabilityStatus,
  FlowerColorVariant,
  FlowerStemProduct,
  Product,
  Toman,
} from "@/types";
import { toPersianDigits } from "./digits";

export type AvailabilityBadgeKind = "available" | "limited" | "out_of_stock" | "seasonal";

export interface ResolvedAvailability {
  orderable: boolean;
  badgeKind: AvailabilityBadgeKind;
  badgeLabelFa: string;
  /** Shown ONLY when `1 <= stock < lowStockThreshold` (Q4). `null` otherwise. */
  lowStockNoticeFa: string | null;
  maxSelectableQuantity: number;
}

export function getEffectiveFlowerStemPrice(
  flower: FlowerStemProduct,
  color?: FlowerColorVariant,
): Toman {
  return color?.priceOverride ?? flower.basePricePerStem;
}

export function isColorAvailable(color: FlowerColorVariant): boolean {
  return (
    color.active &&
    color.stock > 0 &&
    color.availability !== "out_of_stock" &&
    color.availability !== "seasonal_unavailable"
  );
}

function getStockBasedLabel(status: AvailabilityStatus, stock: number): {
  kind: AvailabilityBadgeKind;
  labelFa: string;
} {
  if (status === "seasonal_unavailable") {
    return { kind: "seasonal", labelFa: "ناموجود (خارج از فصل)" };
  }
  if (stock <= 0 || status === "out_of_stock") {
    return { kind: "out_of_stock", labelFa: "ناموجود" };
  }
  if (status === "limited" || stock < businessConfig.inventory.lowStockThreshold) {
    return { kind: "limited", labelFa: "موجودی محدود" };
  }
  return { kind: "available", labelFa: "موجود" };
}

/**
 * Q4 rule: exact stock count is NEVER shown to customers when plentiful.
 * Only reveal the remaining count when `1 <= stock < lowStockThreshold` (default 5).
 */
export function getLowStockNotice(
  stock: number,
  unitLabelFa: string,
  threshold: number = businessConfig.inventory.lowStockThreshold,
): string | null {
  if (stock <= 0 || stock >= threshold) {
    return null;
  }
  return `تنها ${toPersianDigits(stock)} ${unitLabelFa} باقی مانده`;
}

export function isProductOrderable(product: Product): boolean {
  if (product.status !== "active") {
    return false;
  }
  if (product.type === "flower_stem") {
    return product.colors.some((color) => isColorAvailable(color));
  }
  return (
    product.stock > 0 &&
    product.availability !== "out_of_stock" &&
    product.availability !== "seasonal_unavailable"
  );
}

export function getAvailabilityState(
  product: Product,
  colorId?: string,
): ResolvedAvailability {
  if (product.status !== "active") {
    return {
      orderable: false,
      badgeKind: "out_of_stock",
      badgeLabelFa: "ناموجود",
      lowStockNoticeFa: null,
      maxSelectableQuantity: 0,
    };
  }

  if (product.type === "flower_stem") {
    const selectedColor = colorId
      ? product.colors.find((c) => c.id === colorId)
      : undefined;

    if (colorId) {
      if (!selectedColor || !isColorAvailable(selectedColor)) {
        const isSeasonal = selectedColor?.availability === "seasonal_unavailable";
        return {
          orderable: false,
          badgeKind: isSeasonal ? "seasonal" : "out_of_stock",
          badgeLabelFa: isSeasonal ? "ناموجود (خارج از فصل)" : "ناموجود",
          lowStockNoticeFa: null,
          maxSelectableQuantity: 0,
        };
      }
      const badge = getStockBasedLabel(selectedColor.availability, selectedColor.stock);
      return {
        orderable: true,
        badgeKind: badge.kind,
        badgeLabelFa: badge.labelFa,
        lowStockNoticeFa: getLowStockNotice(selectedColor.stock, "شاخه"),
        maxSelectableQuantity: Math.min(product.maxQuantity, selectedColor.stock),
      };
    }

    const availableColors = product.colors.filter(isColorAvailable);
    if (availableColors.length === 0) {
      const allSeasonal =
        product.colors.length > 0 &&
        product.colors.every((c) => c.availability === "seasonal_unavailable");
      return {
        orderable: false,
        badgeKind: allSeasonal ? "seasonal" : "out_of_stock",
        badgeLabelFa: allSeasonal ? "ناموجود (خارج از فصل)" : "ناموجود",
        lowStockNoticeFa: null,
        maxSelectableQuantity: 0,
      };
    }

    const maxStock = Math.max(...availableColors.map((c) => c.stock));
    const isLimited = maxStock < businessConfig.inventory.lowStockThreshold;
    return {
      orderable: true,
      badgeKind: isLimited ? "limited" : "available",
      badgeLabelFa: isLimited ? "موجودی محدود" : "موجود",
      lowStockNoticeFa: isLimited ? getLowStockNotice(maxStock, "شاخه") : null,
      maxSelectableQuantity: Math.min(product.maxQuantity, maxStock),
    };
  }

  const badge = getStockBasedLabel(product.availability, product.stock);
  const orderable = badge.kind === "available" || badge.kind === "limited";
  const unitLabel =
    product.type === "ready_bouquet"
      ? "دسته"
      : product.type === "plush_toy"
        ? "عدد"
        : "عدد";

  return {
    orderable,
    badgeKind: badge.kind,
    badgeLabelFa: badge.labelFa,
    lowStockNoticeFa: orderable ? getLowStockNotice(product.stock, unitLabel) : null,
    maxSelectableQuantity: orderable ? product.stock : 0,
  };
}

export function getSelectableQuantityBounds(
  product: Product,
  colorId?: string,
): { min: number; max: number } {
  const availability = getAvailabilityState(product, colorId);
  if (!availability.orderable) {
    return { min: 0, max: 0 };
  }
  const min = product.type === "flower_stem" ? Math.max(1, product.minQuantity) : 1;
  const max = availability.maxSelectableQuantity;
  return {
    min: max > 0 ? Math.min(min, max) : 0,
    max,
  };
}
