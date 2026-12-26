import type { ISODateString } from "./common";

export interface Address {
  id: string;
  label: string;
  recipientName: string;
  recipientPhone: string;
  provinceId: string;
  provinceName: string;
  cityId: string;
  cityName: string;
  fullAddress: string;
  postalCode?: string;
  plaqueUnit?: string;
  isDefault: boolean;
}

export interface CustomerProfile {
  id: string;
  phone: string;
  /** Optional right after OTP login; required on checkout or review submission (Q13). */
  fullName?: string;
  email?: string;
  addresses: Address[];
  wishlistProductIds: string[];
  createdAt: ISODateString;
}

export type CustomerNotificationKind =
  | "review_rejected"
  | "order_note_reply"
  | "order_status"
  | "cancellation_update";

export interface CustomerNotification {
  id: string;
  customerId: string;
  kind: CustomerNotificationKind;
  titleFa: string;
  bodyFa: string;
  relatedOrderId?: string;
  relatedReviewId?: string;
  relatedProductId?: string;
  isRead: boolean;
  createdAt: ISODateString;
}
