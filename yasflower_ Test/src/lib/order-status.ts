import { businessConfig } from "@/config/business";
import type { Order, OrderStatus } from "@/types";

export interface OrderStatusMeta {
  status: OrderStatus;
  customerLabelFa: string;
  adminLabelFa: string;
  tone: "leaf" | "rose" | "warning" | "danger" | "neutral";
  /** Position on the normal linear customer timeline (`null` for terminal/exception). */
  timelineStep: number | null;
}

export const ORDER_STATUS_META: Record<OrderStatus, OrderStatusMeta> = {
  submitted: {
    status: "submitted",
    customerLabelFa: "ثبت سفارش",
    adminLabelFa: "جدید / دریافت‌شده",
    tone: "rose",
    timelineStep: 0,
  },
  pending_review: {
    status: "pending_review",
    customerLabelFa: "در انتظار بررسی و تأیید",
    adminLabelFa: "در انتظار بررسی مالک",
    tone: "warning",
    timelineStep: 1,
  },
  confirmed: {
    status: "confirmed",
    customerLabelFa: "تأیید شده",
    adminLabelFa: "تأیید شده",
    tone: "leaf",
    timelineStep: 2,
  },
  preparing: {
    status: "preparing",
    customerLabelFa: "در حال آماده‌سازی",
    adminLabelFa: "شروع آماده‌سازی",
    tone: "rose",
    timelineStep: 3,
  },
  assembling: {
    status: "assembling",
    customerLabelFa: "در حال آماده‌سازی دسته‌گل",
    adminLabelFa: "گل‌آرایی و بسته‌بندی",
    tone: "rose",
    timelineStep: 3,
  },
  ready_for_dispatch: {
    status: "ready_for_dispatch",
    customerLabelFa: "آماده ارسال / تحویل",
    adminLabelFa: "آماده تحویل به پیک یا مشتری",
    tone: "leaf",
    timelineStep: 4,
  },
  dispatched: {
    status: "dispatched",
    customerLabelFa: "ارسال‌شده",
    adminLabelFa: "تحویل داده شده به پیک/پست/تیپاکس",
    tone: "leaf",
    timelineStep: 5,
  },
  delivered: {
    status: "delivered",
    customerLabelFa: "تحویل‌شده",
    adminLabelFa: "تحویل نهایی‌شده",
    tone: "leaf",
    timelineStep: 6,
  },
  cancelled: {
    status: "cancelled",
    customerLabelFa: "لغوشده",
    adminLabelFa: "لغوشده",
    tone: "danger",
    timelineStep: null,
  },
  needs_attention: {
    status: "needs_attention",
    customerLabelFa: "نیازمند پیگیری",
    adminLabelFa: "با مشکل مواجه شده / نیازمند تماس",
    tone: "warning",
    timelineStep: null,
  },
};

/**
 * Restricted state machine preventing contradictory status jumps in Admin.
 */
export const ALLOWED_ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  submitted: ["pending_review", "confirmed", "needs_attention", "cancelled"],
  pending_review: ["confirmed", "needs_attention", "cancelled"],
  confirmed: ["preparing", "needs_attention", "cancelled"],
  preparing: ["assembling", "ready_for_dispatch", "needs_attention", "cancelled"],
  assembling: ["ready_for_dispatch", "needs_attention", "cancelled"],
  ready_for_dispatch: ["dispatched", "delivered", "needs_attention", "cancelled"],
  dispatched: ["delivered", "needs_attention"],
  delivered: [],
  cancelled: [],
  needs_attention: [
    "pending_review",
    "confirmed",
    "preparing",
    "ready_for_dispatch",
    "dispatched",
    "cancelled",
  ],
};

export function canTransitionOrderStatus(
  from: OrderStatus,
  to: OrderStatus,
): boolean {
  return ALLOWED_ORDER_TRANSITIONS[from].includes(to);
}

export interface TimelineStep {
  step: number;
  labelFa: string;
  state: "done" | "current" | "upcoming";
}

const CUSTOMER_TIMELINE_LABELS: readonly string[] = [
  "ثبت سفارش",
  "در انتظار بررسی",
  "تأیید سفارش",
  "در حال آماده‌سازی",
  "آماده ارسال / تحویل",
  "ارسال‌شده",
  "تحویل‌شده",
];

export function getCustomerTimelineSteps(order: Order): TimelineStep[] {
  const currentStep = ORDER_STATUS_META[order.status].timelineStep;
  const fallbackDoneStep = order.statusHistory.reduce((max, ev) => {
    const s = ORDER_STATUS_META[ev.status].timelineStep;
    return s !== null && s > max ? s : max;
  }, 0);

  return CUSTOMER_TIMELINE_LABELS.map((labelFa, index) => {
    if (currentStep === null) {
      return {
        step: index,
        labelFa,
        state: index <= fallbackDoneStep ? "done" : "upcoming",
      };
    }
    return {
      step: index,
      labelFa,
      state:
        index < currentStep
          ? "done"
          : index === currentStep
            ? "current"
            : "upcoming",
    };
  });
}

/**
 * Q10: Customers may request cancellation within 10 minutes of ordering;
 * the cancellation itself ALWAYS requires admin approval.
 */
export function canRequestOrderCancellation(
  order: Order,
  now: Date = new Date(),
): { allowed: boolean; reasonFa: string | null } {
  if (order.status === "cancelled") {
    return { allowed: false, reasonFa: "این سفارش قبلاً لغو شده است." };
  }
  if (order.status === "dispatched" || order.status === "delivered") {
    return {
      allowed: false,
      reasonFa: "پس از ارسال یا تحویل سفارش، امکان درخواست لغو وجود ندارد.",
    };
  }
  if (order.cancellationRequest?.status === "pending") {
    return {
      allowed: false,
      reasonFa: "درخواست لغو شما ثبت شده و در انتظار بررسی مدیر فروشگاه است.",
    };
  }
  const elapsedMs = now.getTime() - new Date(order.createdAt).getTime();
  const windowMs = businessConfig.orders.cancellationWindowMinutes * 60 * 1000;
  if (elapsedMs > windowMs) {
    return {
      allowed: false,
      reasonFa: "مهلت ثبت درخواست لغو آنلاین گذشته است؛ برای پیگیری با پشتیبانی تماس بگیرید.",
    };
  }
  return { allowed: true, reasonFa: null };
}
