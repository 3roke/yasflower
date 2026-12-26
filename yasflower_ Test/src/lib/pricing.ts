import type {
  CartState,
  FlowerStemProduct,
  Product,
  Promotion,
  ResolvedShippingOption,
  Toman,
  WrappingSet,
} from "@/types";
import {
  getAvailabilityState,
  getEffectiveFlowerStemPrice,
  isColorAvailable,
} from "./availability";
import {
  evaluateCartPackaging,
  resolveGroupWrapping,
  type CartPackagingEvaluation,
} from "./packaging";
import { getOnlineShippingFee } from "./shipping";

export interface PriceChangeNotice {
  targetType: "standard_item" | "custom_flower" | "wrapping_set";
  refId: string;
  labelFa: string;
  previousPrice: Toman;
  currentPrice: Toman;
}

export interface AvailabilityIssue {
  targetType: "standard_item" | "custom_flower" | "wrapping_set";
  refId: string;
  labelFa: string;
  reasonFa: string;
}

export interface PricedStandardItem {
  cartItemId: string;
  productId: string;
  name: string;
  productType: "ready_bouquet" | "greeting_card" | "plush_toy";
  unitPrice: Toman;
  quantity: number;
  lineSubtotal: Toman;
  isAvailable: boolean;
}

export interface PricedCustomFlowerLine {
  lineId: string;
  flowerId: string;
  flowerName: string;
  colorId: string;
  colorName: string;
  colorHex: string;
  unitPrice: Toman;
  quantity: number;
  lineSubtotal: Toman;
  isAvailable: boolean;
}

export interface PricedCustomBouquetGroup {
  groupId: string;
  label: string;
  flowers: PricedCustomFlowerLine[];
  wrappingSetId: string | null;
  wrappingName: string;
  wrappingColorHex?: string;
  wrappingPrice: Toman;
  isFreeSimpleWrap: boolean;
  flowersSubtotal: Toman;
  groupSubtotal: Toman;
}

export interface CartPricingBreakdown {
  standardItems: PricedStandardItem[];
  customBouquets: PricedCustomBouquetGroup[];
  itemsSubtotal: Toman;
  discountAmount: Toman;
  appliedCouponCode: string | null;
  promotionErrorFa: string | null;
  onlineShippingFee: Toman;
  isShippingPostPaid: boolean;
  shippingNoticeFa: string | null;
  payableOnlineTotal: Toman;
  priceChanges: PriceChangeNotice[];
  availabilityIssues: AvailabilityIssue[];
  packaging: CartPackagingEvaluation;
  canSubmitOrder: boolean;
}

export function calculatePromotionDiscount(
  itemsSubtotal: Toman,
  promotion: Promotion | null | undefined,
  now: Date = new Date(),
): { discountAmount: Toman; errorFa: string | null } {
  if (!promotion) {
    return { discountAmount: 0, errorFa: null };
  }
  if (!promotion.active) {
    return { discountAmount: 0, errorFa: "این کد تخفیف غیرفعال است." };
  }
  if (promotion.startsAt && new Date(promotion.startsAt).getTime() > now.getTime()) {
    return { discountAmount: 0, errorFa: "زمان استفاده از این کد تخفیف هنوز نرسیده است." };
  }
  if (promotion.endsAt && new Date(promotion.endsAt).getTime() < now.getTime()) {
    return { discountAmount: 0, errorFa: "مهلت استفاده از این کد تخفیف تمام شده است." };
  }
  if (promotion.minSubtotalToman && itemsSubtotal < promotion.minSubtotalToman) {
    return {
      discountAmount: 0,
      errorFa: "مبلغ سفارش به حداقل مورد نیاز برای این کد تخفیف نرسیده است.",
    };
  }

  let discount =
    promotion.discountType === "percent"
      ? Math.round((itemsSubtotal * promotion.value) / 100)
      : promotion.value;

  if (promotion.maxDiscountToman && discount > promotion.maxDiscountToman) {
    discount = promotion.maxDiscountToman;
  }

  return {
    discountAmount: Math.max(0, Math.min(discount, itemsSubtotal)),
    errorFa: null,
  };
}

/**
 * Single source of truth for all cart, builder, and checkout totals.
 * Always computes from live catalogue data and flags stale `lastSeen*` prices.
 */
export function calculateCartPricing(params: {
  cart: CartState;
  products: Product[];
  wrappingSets: WrappingSet[];
  shippingOption: ResolvedShippingOption | null;
  promotion?: Promotion | null;
  now?: Date;
}): CartPricingBreakdown {
  const { cart, products, wrappingSets, shippingOption, promotion, now } = params;
  const productMap = new Map(products.map((p) => [p.id, p]));

  const standardItems: PricedStandardItem[] = [];
  const customBouquets: PricedCustomBouquetGroup[] = [];
  const priceChanges: PriceChangeNotice[] = [];
  const availabilityIssues: AvailabilityIssue[] = [];

  for (const item of cart.items) {
    const product = productMap.get(item.productId);
    if (!product || product.type === "flower_stem") {
      availabilityIssues.push({
        targetType: "standard_item",
        refId: item.id,
        labelFa: product?.name ?? "محصول حذف‌شده",
        reasonFa: "این محصول دیگر در فروشگاه موجود نیست.",
      });
      continue;
    }

    const availability = getAvailabilityState(product);
    const unitPrice = product.price;
    const isAvailable = availability.orderable && item.quantity <= availability.maxSelectableQuantity;

    if (!availability.orderable) {
      availabilityIssues.push({
        targetType: "standard_item",
        refId: item.id,
        labelFa: product.name,
        reasonFa: "این محصول در حال حاضر ناموجود است.",
      });
    } else if (item.quantity > availability.maxSelectableQuantity) {
      availabilityIssues.push({
        targetType: "standard_item",
        refId: item.id,
        labelFa: product.name,
        reasonFa: "تعداد انتخاب‌شده از موجودی فعلی بیشتر است.",
      });
    }

    if (unitPrice !== item.lastSeenUnitPrice) {
      priceChanges.push({
        targetType: "standard_item",
        refId: item.id,
        labelFa: product.name,
        previousPrice: item.lastSeenUnitPrice,
        currentPrice: unitPrice,
      });
    }

    standardItems.push({
      cartItemId: item.id,
      productId: product.id,
      name: product.name,
      productType: item.productType,
      unitPrice,
      quantity: item.quantity,
      lineSubtotal: unitPrice * item.quantity,
      isAvailable,
    });
  }

  for (const group of cart.customBouquets) {
    const pricedFlowers: PricedCustomFlowerLine[] = [];

    for (const line of group.flowers) {
      const product = productMap.get(line.flowerId);
      if (!product || product.type !== "flower_stem") {
        availabilityIssues.push({
          targetType: "custom_flower",
          refId: line.id,
          labelFa: "گل حذف‌شده",
          reasonFa: "این گل دیگر در دسترس نیست.",
        });
        continue;
      }

      const flower: FlowerStemProduct = product;
      const color = flower.colors.find((c) => c.id === line.colorId);
      if (!color || !isColorAvailable(color)) {
        availabilityIssues.push({
          targetType: "custom_flower",
          refId: line.id,
          labelFa: `${flower.name}${color ? ` (${color.name})` : ""}`,
          reasonFa: "رنگ انتخاب‌شده این گل در حال حاضر ناموجود است.",
        });
        continue;
      }

      const maxQty = Math.min(flower.maxQuantity, color.stock);
      const isQtyOk = line.quantity >= Math.max(1, flower.minQuantity) && line.quantity <= maxQty;
      if (!isQtyOk) {
        availabilityIssues.push({
          targetType: "custom_flower",
          refId: line.id,
          labelFa: `${flower.name} (${color.name})`,
          reasonFa: "تعداد شاخه خارج از بازه مجاز یا بیش از موجودی فعلی است.",
        });
      }

      const unitPrice = getEffectiveFlowerStemPrice(flower, color);
      if (unitPrice !== line.lastSeenUnitPrice) {
        priceChanges.push({
          targetType: "custom_flower",
          refId: line.id,
          labelFa: `${flower.name} (${color.name})`,
          previousPrice: line.lastSeenUnitPrice,
          currentPrice: unitPrice,
        });
      }

      pricedFlowers.push({
        lineId: line.id,
        flowerId: flower.id,
        flowerName: flower.name,
        colorId: color.id,
        colorName: color.name,
        colorHex: color.hex,
        unitPrice,
        quantity: line.quantity,
        lineSubtotal: unitPrice * line.quantity,
        isAvailable: isQtyOk,
      });
    }

    const flowersSubtotal = pricedFlowers.reduce(
      (sum, f) => sum + f.lineSubtotal,
      0,
    );

    const wrapping = resolveGroupWrapping(group, wrappingSets);
    if (wrapping.isUnavailable && wrapping.issueFa) {
      availabilityIssues.push({
        targetType: "wrapping_set",
        refId: group.id,
        labelFa: wrapping.wrappingSet?.name ?? "بسته‌بندی دسته‌گل",
        reasonFa: wrapping.issueFa,
      });
    } else if (
      !wrapping.isFreeSimpleWrap &&
      wrapping.price !== group.lastSeenWrappingPrice
    ) {
      priceChanges.push({
        targetType: "wrapping_set",
        refId: group.id,
        labelFa: wrapping.wrappingSet?.name ?? "ست بسته‌بندی",
        previousPrice: group.lastSeenWrappingPrice,
        currentPrice: wrapping.price,
      });
    }

    const appliedWrappingPrice =
      pricedFlowers.length > 0 && !wrapping.isFreeSimpleWrap && !wrapping.isUnavailable
        ? wrapping.price
        : 0;

    customBouquets.push({
      groupId: group.id,
      label: group.label,
      flowers: pricedFlowers,
      wrappingSetId: pricedFlowers.length > 0 ? group.wrappingSetId : null,
      wrappingName: wrapping.isFreeSimpleWrap
        ? "بدون بسته‌بندی تزیینی (پوشش ساده رایگان)"
        : wrapping.wrappingSet?.name ?? "ست بسته‌بندی",
      wrappingColorHex: wrapping.wrappingSet?.colorHex,
      wrappingPrice: appliedWrappingPrice,
      isFreeSimpleWrap: wrapping.isFreeSimpleWrap || pricedFlowers.length === 0,
      flowersSubtotal,
      groupSubtotal: flowersSubtotal + appliedWrappingPrice,
    });
  }

  const standardSubtotal = standardItems.reduce(
    (sum, item) => sum + item.lineSubtotal,
    0,
  );
  const customSubtotal = customBouquets.reduce(
    (sum, group) => sum + group.groupSubtotal,
    0,
  );
  const itemsSubtotal = standardSubtotal + customSubtotal;

  const { discountAmount, errorFa: promotionErrorFa } = calculatePromotionDiscount(
    itemsSubtotal,
    promotion,
    now,
  );

  const isShippingPostPaid = shippingOption?.freightPayment === "post_paid_cod";
  const onlineShippingFee = getOnlineShippingFee(shippingOption);
  const payableOnlineTotal = Math.max(
    0,
    itemsSubtotal - discountAmount + onlineShippingFee,
  );

  const packaging = evaluateCartPackaging(cart);
  const canSubmitOrder =
    packaging.canProceedToCheckout &&
    availabilityIssues.length === 0 &&
    priceChanges.length === 0;

  return {
    standardItems,
    customBouquets,
    itemsSubtotal,
    discountAmount,
    appliedCouponCode:
      promotion && discountAmount > 0 ? promotion.code : null,
    promotionErrorFa,
    onlineShippingFee,
    isShippingPostPaid,
    shippingNoticeFa: isShippingPostPaid
      ? shippingOption?.disclaimerFa ?? null
      : null,
    payableOnlineTotal,
    priceChanges,
    availabilityIssues,
    packaging,
    canSubmitOrder,
  };
}
