/**
 * Confirmed business rules & admin-configurable defaults for Yasflower_.
 * All 15 decisions (Q1–Q15) and the 4-method shipping architecture are locked
 * per the owner's specification in `docs/QUESTIONS.md`.
 * Remaining minor clarifications are tracked in `docs/QUESTIONS.md` (§2).
 */

export type ShippingMethodId =
  | "in_store_pickup"
  | "bukan_courier"
  | "pishtaz_post"
  | "tipax_cod";

export type ShippingScope = "bukan_only" | "outside_bukan";

export type FreightPaymentMode = "free" | "prepaid_online" | "post_paid_cod";

export interface DeliveryTimeSlot {
  id: string;
  labelFa: string;
  startHour: number;
  endHour: number;
  enabled: boolean;
}

export interface ShippingMethodConfig {
  id: ShippingMethodId;
  scope: ShippingScope;
  labelFa: string;
  estimateFa: string;
  freightPayment: FreightPaymentMode;
  /** Fee in integer Toman. `null` means unknown/post-paid (never added to online total). */
  defaultFeeToman: number | null;
  enabled: boolean;
  badgeFa?: string;
  disclaimerFa?: string;
}

export const businessConfig = {
  currency: {
    code: "TOMAN" as const,
    labelFa: "تومان",
  },
  catalogLimits: {
    /** Admin-enforced catalog copy limits so cards & PDP headings stay crisp without harsh truncation. */
    productNameMaxLength: 52,
    shortDescriptionMaxLength: 120,
    flowerColorNameMaxLength: 24,
    wrappingSetNameMaxLength: 40,
  },
  wrapping: {
    /** Q5, Q6 — Paper + ribbon are sold together as colour sets, admin-priced. */
    mode: "set" as const,
    noWrappingIsFree: true,
    noWrappingLabelFa: "بدون بسته‌بندی تزیینی (پوشش ساده رایگان)",
    sectionTitleFa: "بسته‌بندی دسته‌گل شما",
  },
  inventory: {
    /** Q4, Q15 — Exact stem tracking; hide exact count unless below threshold. */
    trackExactStems: true,
    lowStockThreshold: 5,
    outOfStockDisplay: "show_disabled" as const,
  },
  customBouquet: {
    /** Q7 — Multiple separately packaged custom bouquets per order allowed. */
    allowMultipleGroupsPerOrder: true,
  },
  standaloneSales: {
    /** Q8 — Plush toys allowed standalone; greeting cards NEVER sold alone. */
    allowPlushOnly: true,
    allowCardOnly: false,
    cardStandaloneBlockedMessageFa:
      "کارت تبریک به‌تنهایی قابل سفارش نیست؛ لطفاً آن را همراه با دسته‌گل آماده، گل شاخه‌ای یا عروسک سفارش دهید.",
  },
  delivery: {
    /** Q1, Q2, Q3, C1, C2, C3 + full shipping specification */
    localProvince: "آذربایجان غربی",
    localCity: "بوکان",
    deliverAllIranCities: true,
    allProductsEligibleOutsideBukan: true,
    timeSlotsApplyToBukanPickup: true,
    scheduling: {
      minLeadTimeHours: 3,
      maxSlotsPerDay: 4,
      defaultTimeSlots: [
        { id: "09-12", labelFa: "۹ تا ۱۲", startHour: 9, endHour: 12, enabled: true },
        { id: "12-15", labelFa: "۱۲ تا ۱۵", startHour: 12, endHour: 15, enabled: true },
        { id: "15-18", labelFa: "۱۵ تا ۱۸", startHour: 15, endHour: 18, enabled: true },
        { id: "18-21", labelFa: "۱۸ تا ۲۱", startHour: 18, endHour: 21, enabled: true },
      ] as readonly DeliveryTimeSlot[],
    },
    pishtazInitialRangeToman: {
      min: 100_000,
      max: 150_000,
    },
    methods: {
      in_store_pickup: {
        id: "in_store_pickup",
        scope: "bukan_only",
        labelFa: "دریافت حضوری از فروشگاه",
        estimateFa: "آماده‌سازی با هماهنگی (همان روز)",
        freightPayment: "free",
        defaultFeeToman: 0,
        enabled: true,
      },
      bukan_courier: {
        id: "bukan_courier",
        scope: "bukan_only",
        labelFa: "ارسال با پیک در محدوده بوکان",
        estimateFa: "ارسال سریع در همان روز (حداقل ۲ تا ۳ ساعت پس از ثبت)",
        freightPayment: "prepaid_online",
        defaultFeeToman: 80_000,
        enabled: true,
      },
      pishtaz_post: {
        id: "pishtaz_post",
        scope: "outside_bukan",
        labelFa: "ارسال با پست پیشتاز",
        estimateFa: "حدود ۷ تا ۱۰ روز کاری (تخمینی)",
        freightPayment: "prepaid_online",
        defaultFeeToman: 120_000,
        enabled: true,
      },
      tipax_cod: {
        id: "tipax_cod",
        scope: "outside_bukan",
        labelFa: "ارسال با تیپاکس",
        estimateFa: "حدود ۳ تا ۴ روز کاری (تخمینی)",
        freightPayment: "post_paid_cod",
        defaultFeeToman: null,
        enabled: true,
        badgeFa: "پرداخت هزینه ارسال هنگام تحویل",
        disclaimerFa:
          "هزینه ارسال تیپاکس در مبلغ پرداختی شما محاسبه نشده است. هزینه حمل سفارش هنگام تحویل درب منزل، مستقیماً توسط شرکت تیپاکس از شما دریافت خواهد شد.",
      },
    } satisfies Record<ShippingMethodId, ShippingMethodConfig>,
  },
  orders: {
    /** Q10, Q11, Q12 */
    manualOwnerConfirmation: true,
    cancellationWindowMinutes: 10,
    cancellationRequiresAdminApproval: true,
    orderNoteOptional: true,
    orderNoteMaxLength: 400,
    orderNoteLabelFa: "توضیحات سفارش (اختیاری)",
    notifyCustomerOnAdminReply: true,
  },
  auth: {
    /** Q13 — Phone OTP only; profile details collected on checkout/review. */
    method: "phone_otp_only" as const,
    demoOtpCode: "123456",
    requireProfileOnlyOnReviewOrCheckout: true,
  },
  reviews: {
    /** Q14 — All reviews require moderation; rejection requires visible reason. */
    allowAnyAuthenticatedUser: true,
    requireModerationForAll: true,
    requireRejectionReason: true,
    notifyCustomerOnRejection: true,
    showVerifiedBuyerBadge: true,
    verifiedBuyerLabelFa: "خریدار محصول",
  },
  labels: {
    addToCart: "افزودن به سبد خرید",
    buildBouquet: "ساخت دسته‌گل اختصاصی",
    submitOrder: "ثبت سفارش",
    trackOrder: "پیگیری سفارش",
    readyBouquets: "دسته‌گل‌های آماده",
  },
} as const;
