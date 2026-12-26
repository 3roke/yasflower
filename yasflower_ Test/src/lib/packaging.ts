import { businessConfig } from "@/config/business";
import type {
  CartState,
  CustomBouquetGroup,
  Toman,
  WrappingSet,
} from "@/types";

export interface CartPackagingEvaluation {
  isEmpty: boolean;
  hasReadyBouquet: boolean;
  hasCustomBouquets: boolean;
  hasPlush: boolean;
  hasCard: boolean;
  /**
   * True strictly when at least one custom flower composition group has >= 1 flower.
   * False for ready-only, plush-only, card-only, card+plush, ready+card, ready+plush.
   */
  requiresWrappingPrompt: boolean;
  /** Exact group IDs eligible for optional wrapping set selection. */
  eligibleCustomBouquetIds: string[];
  /**
   * Q8 rule: Greeting cards may NOT be sold alone.
   * Allowed alongside ready bouquet, custom flowers, or plush toy (card + plush is OK).
   */
  isCardOnlyViolation: boolean;
  canProceedToCheckout: boolean;
  blockingReasonFa: string | null;
}

export interface ResolvedGroupWrapping {
  isFreeSimpleWrap: boolean;
  wrappingSet: WrappingSet | null;
  price: Toman;
  isUnavailable: boolean;
  issueFa: string | null;
}

/**
 * Evaluates all packaging eligibility & Q8 standalone rules from Brief §6.1.
 */
export function evaluateCartPackaging(cart: CartState): CartPackagingEvaluation {
  const hasReadyBouquet = cart.items.some(
    (item) => item.productType === "ready_bouquet" && item.quantity > 0,
  );
  const hasPlush = cart.items.some(
    (item) => item.productType === "plush_toy" && item.quantity > 0,
  );
  const hasCard = cart.items.some(
    (item) => item.productType === "greeting_card" && item.quantity > 0,
  );

  const eligibleCustomBouquetIds = cart.customBouquets
    .filter((group) => group.flowers.some((line) => line.quantity > 0))
    .map((group) => group.id);

  const hasCustomBouquets = eligibleCustomBouquetIds.length > 0;
  const isEmpty = !hasReadyBouquet && !hasPlush && !hasCard && !hasCustomBouquets;

  const isCardOnlyViolation =
    hasCard &&
    !hasReadyBouquet &&
    !hasCustomBouquets &&
    !hasPlush &&
    !businessConfig.standaloneSales.allowCardOnly;

  const blockingReasonFa = isCardOnlyViolation
    ? businessConfig.standaloneSales.cardStandaloneBlockedMessageFa
    : null;

  return {
    isEmpty,
    hasReadyBouquet,
    hasCustomBouquets,
    hasPlush,
    hasCard,
    requiresWrappingPrompt: hasCustomBouquets,
    eligibleCustomBouquetIds,
    isCardOnlyViolation,
    canProceedToCheckout: !isEmpty && !isCardOnlyViolation,
    blockingReasonFa,
  };
}

/** Ready-made bouquets ALWAYS keep their predefined wrapping. */
export function isReadyBouquetWrappingEditable(): false {
  return false;
}

/** Wrapping sets may only attach to a custom bouquet group containing flowers. */
export function canAttachWrappingToGroup(group: CustomBouquetGroup): boolean {
  return group.flowers.some((line) => line.quantity > 0);
}

/**
 * Resolves a group's chosen paired paper+ribbon colour set (Q5, Q6).
 * When `wrappingSetId` is `null`, returns the free simple protective wrap option.
 */
export function resolveGroupWrapping(
  group: CustomBouquetGroup,
  wrappingSets: WrappingSet[],
): ResolvedGroupWrapping {
  if (!group.wrappingSetId) {
    return {
      isFreeSimpleWrap: true,
      wrappingSet: null,
      price: 0,
      isUnavailable: false,
      issueFa: null,
    };
  }

  const found = wrappingSets.find((set) => set.id === group.wrappingSetId);
  if (
    !found ||
    !found.active ||
    found.stock <= 0 ||
    found.availability === "out_of_stock" ||
    found.availability === "seasonal_unavailable"
  ) {
    return {
      isFreeSimpleWrap: false,
      wrappingSet: found ?? null,
      price: found?.price ?? group.lastSeenWrappingPrice,
      isUnavailable: true,
      issueFa: found
        ? `ست بسته‌بندی «${found.name}» فعلاً ناموجود است؛ لطفاً ست دیگری یا گزینه رایگان را انتخاب کنید.`
        : "ست بسته‌بندی انتخاب‌شده دیگر در دسترس نیست؛ لطفاً گزینه جدیدی انتخاب کنید.",
    };
  }

  return {
    isFreeSimpleWrap: false,
    wrappingSet: found,
    price: found.price,
    isUnavailable: false,
    issueFa: null,
  };
}
