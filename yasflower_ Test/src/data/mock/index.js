"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockWrappingSets = exports.mockStoreProfileSettings = exports.mockShippingSettings = exports.mockReviews = exports.mockReadyBouquets = exports.mockProvinces = exports.mockPromotions = exports.mockPlushToys = exports.mockOrders = exports.mockOccasions = exports.mockNotifications = exports.mockHomepageSections = exports.mockHomepageBanners = exports.mockFlowers = exports.mockFaqs = exports.mockCustomers = exports.mockCities = exports.mockCards = exports.mockProducts = void 0;
const cards_1 = require("./cards");
Object.defineProperty(exports, "mockCards", { enumerable: true, get: function () { return cards_1.mockCards; } });
const content_1 = require("./content");
Object.defineProperty(exports, "mockFaqs", { enumerable: true, get: function () { return content_1.mockFaqs; } });
Object.defineProperty(exports, "mockHomepageBanners", { enumerable: true, get: function () { return content_1.mockHomepageBanners; } });
Object.defineProperty(exports, "mockHomepageSections", { enumerable: true, get: function () { return content_1.mockHomepageSections; } });
Object.defineProperty(exports, "mockPromotions", { enumerable: true, get: function () { return content_1.mockPromotions; } });
Object.defineProperty(exports, "mockStoreProfileSettings", { enumerable: true, get: function () { return content_1.mockStoreProfileSettings; } });
const customers_1 = require("./customers");
Object.defineProperty(exports, "mockCustomers", { enumerable: true, get: function () { return customers_1.mockCustomers; } });
Object.defineProperty(exports, "mockNotifications", { enumerable: true, get: function () { return customers_1.mockNotifications; } });
const flowers_1 = require("./flowers");
Object.defineProperty(exports, "mockFlowers", { enumerable: true, get: function () { return flowers_1.mockFlowers; } });
const occasions_1 = require("./occasions");
Object.defineProperty(exports, "mockOccasions", { enumerable: true, get: function () { return occasions_1.mockOccasions; } });
const orders_1 = require("./orders");
Object.defineProperty(exports, "mockOrders", { enumerable: true, get: function () { return orders_1.mockOrders; } });
const plush_toys_1 = require("./plush-toys");
Object.defineProperty(exports, "mockPlushToys", { enumerable: true, get: function () { return plush_toys_1.mockPlushToys; } });
const ready_bouquets_1 = require("./ready-bouquets");
Object.defineProperty(exports, "mockReadyBouquets", { enumerable: true, get: function () { return ready_bouquets_1.mockReadyBouquets; } });
const reviews_1 = require("./reviews");
Object.defineProperty(exports, "mockReviews", { enumerable: true, get: function () { return reviews_1.mockReviews; } });
const shipping_1 = require("./shipping");
Object.defineProperty(exports, "mockCities", { enumerable: true, get: function () { return shipping_1.mockCities; } });
Object.defineProperty(exports, "mockProvinces", { enumerable: true, get: function () { return shipping_1.mockProvinces; } });
Object.defineProperty(exports, "mockShippingSettings", { enumerable: true, get: function () { return shipping_1.mockShippingSettings; } });
const wrapping_sets_1 = require("./wrapping-sets");
Object.defineProperty(exports, "mockWrappingSets", { enumerable: true, get: function () { return wrapping_sets_1.mockWrappingSets; } });
/**
 * Isolated mock dataset bundle.
 * NEVER import this from UI components — consume through `src/services`.
 */
exports.mockProducts = [
    ...ready_bouquets_1.mockReadyBouquets,
    ...flowers_1.mockFlowers,
    ...cards_1.mockCards,
    ...plush_toys_1.mockPlushToys,
];
