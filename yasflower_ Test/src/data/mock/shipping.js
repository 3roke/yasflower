"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockShippingSettings = exports.mockCities = exports.mockProvinces = void 0;
const business_1 = require("@/config/business");
exports.mockProvinces = [
    { id: "prov-wa", name: "آذربایجان غربی" },
    { id: "prov-ea", name: "آذربایجان شرقی" },
    { id: "prov-kd", name: "کردستان" },
    { id: "prov-th", name: "تهران" },
    { id: "prov-ab", name: "البرز" },
    { id: "prov-is", name: "اصفهان" },
    { id: "prov-fs", name: "فارس" },
    { id: "prov-kr", name: "خراسان رضوی" },
    { id: "prov-gl", name: "گیلان" },
    { id: "prov-kz", name: "خوزستان" },
];
exports.mockCities = [
    { id: "city-bukan", provinceId: "prov-wa", name: "بوکان", isLocalBase: true, active: true },
    { id: "city-mahabad", provinceId: "prov-wa", name: "مهاباد", postTariffGroupId: "grp-nearby", active: true },
    { id: "city-urmia", provinceId: "prov-wa", name: "ارومیه", postTariffGroupId: "grp-nearby", active: true },
    { id: "city-miandoab", provinceId: "prov-wa", name: "میاندوآب", postTariffGroupId: "grp-nearby", active: true },
    { id: "city-saqqez", provinceId: "prov-kd", name: "سقز", postTariffGroupId: "grp-nearby", active: true },
    { id: "city-sanandaj", provinceId: "prov-kd", name: "سنندج", postTariffGroupId: "grp-nearby", active: true },
    { id: "city-tabriz", provinceId: "prov-ea", name: "تبریز", postTariffGroupId: "grp-nearby", active: true },
    { id: "city-tehran", provinceId: "prov-th", name: "تهران", active: true },
    { id: "city-karaj", provinceId: "prov-ab", name: "کرج", active: true },
    { id: "city-isfahan", provinceId: "prov-is", name: "اصفهان", active: true },
    { id: "city-shiraz", provinceId: "prov-fs", name: "شیراز", active: true },
    { id: "city-mashhad", provinceId: "prov-kr", name: "مشهد", active: true },
    { id: "city-rasht", provinceId: "prov-gl", name: "رشت", active: true },
    { id: "city-ahvaz", provinceId: "prov-kz", name: "اهواز", active: true },
];
exports.mockShippingSettings = {
    bukanCourierFeeToman: 80_000,
    pishtazDefaultFeeToman: 120_000,
    postTariffGroups: [
        {
            id: "grp-nearby",
            name: "شهرهای هم‌جوار (پست پیشتاز)",
            feeToman: 100_000,
            cityIds: [
                "city-mahabad",
                "city-urmia",
                "city-miandoab",
                "city-saqqez",
                "city-sanandaj",
                "city-tabriz",
            ],
        },
    ],
    cityPostFeeOverrides: {
        "city-mashhad": 140_000,
        "city-ahvaz": 145_000,
    },
    methods: {
        in_store_pickup: { ...business_1.businessConfig.delivery.methods.in_store_pickup },
        bukan_courier: { ...business_1.businessConfig.delivery.methods.bukan_courier },
        pishtaz_post: { ...business_1.businessConfig.delivery.methods.pishtaz_post },
        tipax_cod: { ...business_1.businessConfig.delivery.methods.tipax_cod },
    },
    minLeadTimeHours: business_1.businessConfig.delivery.scheduling.minLeadTimeHours,
    timeSlots: business_1.businessConfig.delivery.scheduling.defaultTimeSlots.map((slot) => ({
        ...slot,
    })),
    pickupAddressFa: "بوکان، آذربایجان غربی (آدرس دقیق فروشگاه پس از تأیید مالک اینجا نمایش داده می‌شود)",
    pickupInstructionsFa: "پس از تأیید سفارش و آماده‌سازی در بازه زمانی انتخاب‌شده، می‌توانید با ارائه شماره سفارش حضوری تحویل بگیرید.",
};
