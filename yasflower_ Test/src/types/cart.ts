import type { ISODateString, Toman } from "./common";

export type StandardCartProductType =
  | "ready_bouquet"
  | "greeting_card"
  | "plush_toy";

export interface CartStandardItem {
  id: string;
  productId: string;
  productType: StandardCartProductType;
  quantity: number;
  /** Snapshot of the unit price the customer last saw, for price-change detection. */
  lastSeenUnitPrice: Toman;
  addedAt: ISODateString;
}

export interface CustomBouquetFlowerLine {
  id: string;
  flowerId: string;
  colorId: string;
  quantity: number;
  /** Snapshot of the per-stem price the customer last saw. */
  lastSeenUnitPrice: Toman;
}

/**
 * A single custom flower composition group.
 * Wrapping set is attached ONLY to this group (never to the whole cart or ready bouquets).
 */
export interface CustomBouquetGroup {
  id: string;
  label: string;
  flowers: CustomBouquetFlowerLine[];
  /** `null` means free simple protective wrap («بدون بسته‌بندی تزیینی»). */
  wrappingSetId: string | null;
  /** Snapshot of the wrapping set price the customer last saw (`0` when null). */
  lastSeenWrappingPrice: Toman;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface CartState {
  items: CartStandardItem[];
  customBouquets: CustomBouquetGroup[];
  couponCode: string | null;
}
