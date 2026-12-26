"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockStoreProfileSettings = exports.mockFaqs = exports.mockHomepageSections = exports.mockHomepageBanners = exports.mockPromotions = void 0;
exports.mockPromotions = [
    {
        id: "promo-yas10",
        code: "YAS10",
        titleFa: "۱۰ درصد تخفیف نمونه (نسخه نمایشی)",
        discountType: "percent",
        value: 10,
        minSubtotalToman: 500_000,
        maxDiscountToman: 200_000,
        active: true,
    },
    {
        id: "promo-fixed50",
        code: "WELCOME50",
        titleFa: "۵۰٬۰۰۰ تومان تخفیف اولین سفارش (نمایشی)",
        discountType: "fixed",
        value: 50_000,
        minSubtotalToman: 400_000,
        active: true,
    },
];
exports.mockHomepageBanners = [
    {
        id: "banner-hero-1",
        titleFa: "بعضی حس‌ها، ماندنی‌اند.",
        subtitleFa: "دسته‌گل‌های آماده را فوری سفارش دهید یا شاخه‌به‌شاخه دسته‌گل اختصاصی خودتان را بسازید.",
        ctaLabelFa: "دسته‌گل‌های آماده",
        ctaHref: "/bouquets",
        secondaryCtaLabelFa: "ساخت دسته‌گل اختصاصی",
        secondaryCtaHref: "/builder",
        desktopImageUrl: null,
        mobileImageUrl: null,
        active: true,
        sortOrder: 1,
    },
];
exports.mockHomepageSections = [
    { id: "sec-1", key: "hero", titleFa: "بنر اصلی", enabled: true, sortOrder: 1 },
    { id: "sec-2", key: "occasions", titleFa: "انتخاب بر اساس مناسبت", enabled: true, sortOrder: 2 },
    { id: "sec-3", key: "featured_ready_bouquets", titleFa: "دسته‌گل‌های آماده", enabled: true, sortOrder: 3 },
    { id: "sec-4", key: "custom_builder_promo", titleFa: "ساخت دسته‌گل اختصاصی", enabled: true, sortOrder: 4 },
    { id: "sec-5", key: "featured_flowers", titleFa: "گل‌های شاخه‌ای منتخب", enabled: true, sortOrder: 5 },
    { id: "sec-6", key: "cards_and_plush", titleFa: "عروسک و کارت تبریک", enabled: true, sortOrder: 6 },
    { id: "sec-7", key: "delivery_info", titleFa: "راهنمای ارسال", enabled: true, sortOrder: 7 },
    { id: "sec-8", key: "faq", titleFa: "پرسش‌های متداول", enabled: true, sortOrder: 8 },
];
exports.mockFaqs = [
    {
        id: "faq-1",
        questionFa: "فرق دسته‌گل آماده با دسته‌گل اختصاصی چیست؟",
        answerFa: "دسته‌گل آماده با چیدمان و بسته‌بندی ثابت طراحی شده است و فقط می‌توانید هدیه همراه آن (کارت یا عروسک) را اضافه کنید. در دسته‌گل اختصاصی خودتان نوع گل، رنگ، تعداد شاخه و در صورت تمایل ست کاغذ و روبان را انتخاب می‌کنید.",
        categoryFa: "سفارش",
        active: true,
        sortOrder: 1,
    },
    {
        id: "faq-2",
        questionFa: "آیا انتخاب کاغذ و روبان برای دسته‌گل اختصاصی اجباری است؟",
        answerFa: "خیر؛ می‌توانید بدون هزینه اضافی گزینه «بدون بسته‌بندی تزیینی (پوشش ساده رایگان)» را انتخاب کنید یا یکی از ست‌های رنگی کاغذ و روبان را اضافه کنید.",
        categoryFa: "بسته‌بندی",
        active: true,
        sortOrder: 2,
    },
    {
        id: "faq-3",
        questionFa: "هزینه ارسال برای بوکان و شهرهای دیگر چطور محاسبه می‌شود؟",
        answerFa: "در بوکان دو گزینه دریافت حضوری (رایگان) و پیک بوکان دارید. برای سایر شهرها پست پیشتاز (پرداخت آنلاین با تعرفه مشخص) و تیپاکس (پس‌کرایه هنگام تحویل درب منزل) نمایش داده می‌شود.",
        categoryFa: "ارسال",
        active: true,
        sortOrder: 3,
    },
    {
        id: "faq-4",
        questionFa: "آیا می‌توانم کارت تبریک را به تنهایی سفارش بدهم؟",
        answerFa: "کارت تبریک به‌تنهایی قابل سفارش نیست و باید همراه با دسته‌گل آماده، گل شاخه‌ای یا عروسک در سبد باشد. اما عروسک را می‌توانید به تنهایی هم سفارش دهید.",
        categoryFa: "سفارش",
        active: true,
        sortOrder: 4,
    },
    {
        id: "faq-5",
        questionFa: "آیا می‌توانم متن دلخواه روی کارت تبریک بنویسم؟",
        answerFa: "کارت‌های تبریک دارای طراحی و متن پیش‌فرض آماده هستند و متن دلخواه روی کارت چاپ نمی‌شود. اگر نکته مهمی درباره سفارش یا تحویل دارید، از بخش «توضیحات سفارش (اختیاری)» در صفحه تکمیل خرید استفاده کنید.",
        categoryFa: "کارت تبریک",
        active: true,
        sortOrder: 5,
    },
];
exports.mockStoreProfileSettings = {
    storeName: "Yasflower_",
    phoneLabelFa: "ثبت نشده (شماره تماس آزمایشی)",
    addressLabelFa: "بوکان، آذربایجان غربی (آدرس دقیق پس از تأیید مالک ثبت می‌شود)",
    workingHoursFa: "پس از تأیید مالک اعلام می‌شود",
    deliveryNoticeStripFa: "ارسال همان‌روز در بوکان · ارسال به سراسر ایران با پست پیشتاز و تیپاکس",
    isPlaceholder: true,
};
