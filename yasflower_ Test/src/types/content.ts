import type { ISODateString, Toman } from "./common";

export type PromotionDiscountType = "percent" | "fixed";

export interface Promotion {
  id: string;
  code: string;
  titleFa: string;
  discountType: PromotionDiscountType;
  /** Percent 1–100 or fixed integer Toman. */
  value: number;
  minSubtotalToman?: Toman;
  maxDiscountToman?: Toman;
  startsAt?: ISODateString;
  endsAt?: ISODateString;
  active: boolean;
}

export interface HomepageBanner {
  id: string;
  titleFa: string;
  subtitleFa: string;
  ctaLabelFa: string;
  ctaHref: string;
  secondaryCtaLabelFa?: string;
  secondaryCtaHref?: string;
  desktopImageUrl: string | null;
  mobileImageUrl: string | null;
  active: boolean;
  sortOrder: number;
}

export type HomepageSectionKey =
  | "hero"
  | "occasions"
  | "featured_ready_bouquets"
  | "custom_builder_promo"
  | "featured_flowers"
  | "cards_and_plush"
  | "delivery_info"
  | "faq";

export interface HomepageSectionConfig {
  id: string;
  key: HomepageSectionKey;
  titleFa: string;
  enabled: boolean;
  sortOrder: number;
}

export interface FaqItem {
  id: string;
  questionFa: string;
  answerFa: string;
  categoryFa: string;
  active: boolean;
  sortOrder: number;
}

export interface StoreProfileSettings {
  storeName: string;
  phoneLabelFa: string;
  addressLabelFa: string;
  workingHoursFa: string;
  deliveryNoticeStripFa: string;
  isPlaceholder: boolean;
}
