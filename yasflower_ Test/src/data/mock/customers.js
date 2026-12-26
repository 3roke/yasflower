"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockNotifications = exports.mockCustomers = void 0;
exports.mockCustomers = [
    {
        id: "cust-demo-1",
        phone: "09000000001",
        fullName: "کاربر نمایشی بوکان",
        addresses: [
            {
                id: "addr-bukan-1",
                label: "خانه (بوکان)",
                recipientName: "گیرنده نمایشی",
                recipientPhone: "09000000001",
                provinceId: "prov-wa",
                provinceName: "آذربایجان غربی",
                cityId: "city-bukan",
                cityName: "بوکان",
                fullAddress: "بوکان، نشانی نمونه برای آزمایش ثبت سفارش",
                postalCode: "5951111111",
                plaqueUnit: "پلاک نمونه",
                isDefault: true,
            },
            {
                id: "addr-tehran-1",
                label: "محل کار (تهران)",
                recipientName: "گیرنده نمایشی تهران",
                recipientPhone: "09000000002",
                provinceId: "prov-th",
                provinceName: "تهران",
                cityId: "city-tehran",
                cityName: "تهران",
                fullAddress: "تهران، نشانی نمونه جهت تست پست پیشتاز و تیپاکس",
                postalCode: "1411111111",
                isDefault: false,
            },
        ],
        wishlistProductIds: ["rb-roya-rose", "fl-dutch-rose", "plush-bear-cream"],
        createdAt: "2026-12-01T10:00:00.000Z",
    },
];
exports.mockNotifications = [
    {
        id: "notif-1",
        customerId: "cust-demo-1",
        kind: "review_rejected",
        titleFa: "نتیجه بررسی نظر شما",
        bodyFa: "نظر شما برای «دسته‌گل آفتاب و بابونه» تأیید نشد. دلیل: متن نظر کوتاه و نامرتبط با محصول بوده است؛ در صورت تمایل نظر کامل‌تری ثبت کنید.",
        relatedReviewId: "rev-rejected-1",
        relatedProductId: "rb-sunlight-daisy",
        isRead: false,
        createdAt: "2026-12-22T14:20:00.000Z",
    },
    {
        id: "notif-2",
        customerId: "cust-demo-1",
        kind: "order_note_reply",
        titleFa: "پاسخ فروشگاه به توضیحات سفارش",
        bodyFa: "درباره سفارش YF-1002: هماهنگی با پیک برای بازه ۱۵ تا ۱۸ انجام شد.",
        relatedOrderId: "ord-1002",
        isRead: true,
        createdAt: "2026-12-24T11:10:00.000Z",
    },
];
