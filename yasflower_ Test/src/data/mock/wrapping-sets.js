"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockWrappingSets = void 0;
/**
 * Q5 & Q6: Paired paper + ribbon colour SETS (admin-priced).
 * Never displayed as standalone catalogue products.
 * Attached ONLY to a CustomBouquetGroup (simple wrap without a set is free).
 */
exports.mockWrappingSets = [
    {
        id: "wrap-rose-blush",
        name: "ست صورتی پاستلی",
        colorName: "صورتی روشن",
        colorHex: "#FACDDD",
        paperDescription: "کاغذ ضدآب مات صورتی پاستلی دو لایه",
        ribbonDescription: "روبان ساتن هم‌رنگ",
        price: 35_000,
        stock: 25,
        availability: "in_stock",
        previewImageUrl: null,
        active: true,
        sortOrder: 1,
    },
    {
        id: "wrap-cream-ivory",
        name: "ست کرم عاجی",
        colorName: "کرم",
        colorHex: "#F2E6D0",
        paperDescription: "کاغذ بافت‌دار کرم روشن با لبه تمیز",
        ribbonDescription: "روبان نخی کرم مات",
        price: 35_000,
        stock: 30,
        availability: "in_stock",
        previewImageUrl: null,
        active: true,
        sortOrder: 2,
    },
    {
        id: "wrap-leaf-green",
        name: "ست سبز یشمی",
        colorName: "سبز تیره",
        colorHex: "#1F5C45",
        paperDescription: "کاغذ مات سبز برگ با آستر کرم نازک",
        ribbonDescription: "روبان ساتن سبز یشمی",
        price: 45_000,
        stock: 18,
        availability: "in_stock",
        previewImageUrl: null,
        active: true,
        sortOrder: 3,
    },
    {
        id: "wrap-kraft-natural",
        name: "ست کرافت طبیعی",
        colorName: "کرافت",
        colorHex: "#C7A882",
        paperDescription: "کاغذ کرافت کلاسیک مقاوم",
        ribbonDescription: "بند کنفی طبیعی",
        price: 25_000,
        stock: 4, // Low stock (< 5)
        availability: "limited",
        previewImageUrl: null,
        active: true,
        sortOrder: 4,
    },
    {
        id: "wrap-burgundy",
        name: "ست زرشکی کلاسیک",
        colorName: "زرشکی",
        colorHex: "#A92456",
        paperDescription: "کاغذ ضدآب زرشکی مات با حاشیه ظریف",
        ribbonDescription: "روبان ساتن زرشکی",
        price: 40_000,
        stock: 14,
        availability: "in_stock",
        previewImageUrl: null,
        active: true,
        sortOrder: 5,
    },
    {
        id: "wrap-charcoal-oos",
        name: "ست طوسی ذغالی (ناموجود)",
        colorName: "طوسی تیره",
        colorHex: "#5B5458",
        paperDescription: "کاغذ مات طوسی ذغالی",
        ribbonDescription: "روبان مشکی مات",
        price: 40_000,
        stock: 0, // Out-of-stock edge case
        availability: "out_of_stock",
        previewImageUrl: null,
        active: true,
        sortOrder: 6,
    },
];
