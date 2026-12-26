import type { FreightPaymentMode, ShippingMethodId } from "@/config/business";
import type { ISODateString, Toman } from "./common";
import type { StandardCartProductType } from "./cart";

export type OrderStatus =
  | "submitted"
  | "pending_review"
  | "confirmed"
  | "preparing"
  | "assembling"
  | "ready_for_dispatch"
  | "dispatched"
  | "delivered"
  | "cancelled"
  | "needs_attention";

export type PaymentStatus =
  | "demo_paid"
  | "pending_confirmation"
  | "refunded"
  | "cancelled";

export type CancellationRequestStatus = "pending" | "approved" | "rejected";

export interface CancellationRequest {
  requestedAt: ISODateString;
  reason?: string;
  status: CancellationRequestStatus;
  decidedAt?: ISODateString;
  adminNote?: string;
}

export interface OrderItemSnapshot {
  id: string;
  productId: string;
  productType: StandardCartProductType;
  productNameSnapshot: string;
  imageUrlSnapshot: string | null;
  unitPriceSnapshot: Toman;
  quantity: number;
  lineSubtotalSnapshot: Toman;
  /** Populated only for greeting_card items. */
  predefinedMessageSnapshot?: string;
}

export interface CustomBouquetFlowerSnapshot {
  flowerId: string;
  flowerNameSnapshot: string;
  colorId: string;
  colorNameSnapshot: string;
  colorHexSnapshot: string;
  quantity: number;
  unitPriceSnapshot: Toman;
  lineSubtotalSnapshot: Toman;
}

export interface CustomBouquetWrappingSnapshot {
  wrappingSetId: string | null;
  nameSnapshot: string;
  colorNameSnapshot?: string;
  colorHexSnapshot?: string;
  priceSnapshot: Toman;
}

export interface CustomBouquetSnapshot {
  id: string;
  label: string;
  flowers: CustomBouquetFlowerSnapshot[];
  wrapping: CustomBouquetWrappingSnapshot;
  flowersSubtotalSnapshot: Toman;
  groupSubtotalSnapshot: Toman;
}

export interface OrderShippingSnapshot {
  methodId: ShippingMethodId;
  methodLabelSnapshot: string;
  estimateSnapshot: string;
  freightPayment: FreightPaymentMode;
  /** Exact fee charged online (`0` for free pickup AND for post-paid Tipax COD). */
  onlineShippingFeeSnapshot: Toman;
  isPostPaidCod: boolean;
  disclaimerSnapshot?: string;
  deliveryDate?: string;
  timeSlotId?: string;
  timeSlotLabelSnapshot?: string;
  recipientName: string;
  recipientPhone: string;
  provinceName: string;
  cityName: string;
  fullAddress: string;
  postalCode?: string;
  plaqueUnit?: string;
}

export interface OrderStatusEvent {
  status: OrderStatus;
  at: ISODateString;
  actorLabelFa: string;
  note?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerPhone: string;
  customerName: string;
  createdAt: ISODateString;
  updatedAt: ISODateString;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentReference?: string;
  isDemoOrder: boolean;
  items: OrderItemSnapshot[];
  customBouquets: CustomBouquetSnapshot[];
  shipping: OrderShippingSnapshot;
  itemsSubtotal: Toman;
  discountAmount: Toman;
  couponCode?: string;
  onlineShippingFee: Toman;
  payableOnlineTotal: Toman;
  /** Optional customer note — never confused with predefined greeting card text. */
  customerOrderNote?: string;
  /** Optional admin reply visible to customer (triggers in-site notification). */
  adminReplyToNote?: string;
  adminReplyAt?: ISODateString;
  /** Internal staff-only note — NEVER exposed to customers. */
  internalAdminNote?: string;
  cancellationRequest?: CancellationRequest;
  statusHistory: OrderStatusEvent[];
}
