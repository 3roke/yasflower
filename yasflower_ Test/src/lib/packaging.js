"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateCartPackaging = evaluateCartPackaging;
exports.isReadyBouquetWrappingEditable = isReadyBouquetWrappingEditable;
exports.canAttachWrappingToGroup = canAttachWrappingToGroup;
exports.resolveGroupWrapping = resolveGroupWrapping;
const business_1 = require("@/config/business");
/**
 * Evaluates all packaging eligibility & Q8 standalone rules from Brief §6.1.
 */
function evaluateCartPackaging(cart) {
    const hasReadyBouquet = cart.items.some((item) => item.productType === "ready_bouquet" && item.quantity > 0);
    const hasPlush = cart.items.some((item) => item.productType === "plush_toy" && item.quantity > 0);
    const hasCard = cart.items.some((item) => item.productType === "greeting_card" && item.quantity > 0);
    const eligibleCustomBouquetIds = cart.customBouquets
        .filter((group) => group.flowers.some((line) => line.quantity > 0))
        .map((group) => group.id);
    const hasCustomBouquets = eligibleCustomBouquetIds.length > 0;
    const isEmpty = !hasReadyBouquet && !hasPlush && !hasCard && !hasCustomBouquets;
    const isCardOnlyViolation = hasCard &&
        !hasReadyBouquet &&
        !hasCustomBouquets &&
        !hasPlush &&
        !business_1.businessConfig.standaloneSales.allowCardOnly;
    const blockingReasonFa = isCardOnlyViolation
        ? business_1.businessConfig.standaloneSales.cardStandaloneBlockedMessageFa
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
function isReadyBouquetWrappingEditable() {
    return false;
}
/** Wrapping sets may only attach to a custom bouquet group containing flowers. */
function canAttachWrappingToGroup(group) {
    return group.flowers.some((line) => line.quantity > 0);
}
/**
 * Resolves a group's chosen paired paper+ribbon colour set (Q5, Q6).
 * When `wrappingSetId` is `null`, returns the free simple protective wrap option.
 */
function resolveGroupWrapping(group, wrappingSets) {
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
    if (!found ||
        !found.active ||
        found.stock <= 0 ||
        found.availability === "out_of_stock" ||
        found.availability === "seasonal_unavailable") {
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
