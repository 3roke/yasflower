"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ALLOWED_ORDER_TRANSITIONS = exports.ORDER_STATUS_META = void 0;
exports.canTransitionOrderStatus = canTransitionOrderStatus;
exports.getCustomerTimelineSteps = getCustomerTimelineSteps;
exports.canRequestOrderCancellation = canRequestOrderCancellation;
const business_1 = require("@/config/business");
exports.ORDER_STATUS_META = {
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
exports.ALLOWED_ORDER_TRANSITIONS = {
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
function canTransitionOrderStatus(from, to) {
    return exports.ALLOWED_ORDER_TRANSITIONS[from].includes(to);
}
const CUSTOMER_TIMELINE_LABELS = [
    "ثبت سفارش",
    "در انتظار بررسی",
    "تأیید سفارش",
    "در حال آماده‌سازی",
    "آماده ارسال / تحویل",
    "ارسال‌شده",
    "تحویل‌شده",
];
function getCustomerTimelineSteps(order) {
    const currentStep = exports.ORDER_STATUS_META[order.status].timelineStep;
    const fallbackDoneStep = order.statusHistory.reduce((max, ev) => {
        const s = exports.ORDER_STATUS_META[ev.status].timelineStep;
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
            state: index < currentStep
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
function canRequestOrderCancellation(order, now = new Date()) {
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
    const windowMs = business_1.businessConfig.orders.cancellationWindowMinutes * 60 * 1000;
    if (elapsedMs > windowMs) {
        return {
            allowed: false,
            reasonFa: "مهلت ثبت درخواست لغو آنلاین گذشته است؛ برای پیگیری با پشتیبانی تماس بگیرید.",
        };
    }
    return { allowed: true, reasonFa: null };
}
