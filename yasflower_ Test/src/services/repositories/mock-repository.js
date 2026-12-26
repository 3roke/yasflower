"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMockRepositories = createMockRepositories;
const mock_1 = require("@/data/mock");
const digits_1 = require("@/lib/digits");
function filterProducts(query) {
    let result = [...mock_1.mockProducts];
    if (!query?.includeInactive) {
        result = result.filter((p) => p.status === "active");
    }
    if (query?.type) {
        result = result.filter((p) => p.type === query.type);
    }
    if (query?.occasionId) {
        result = result.filter((p) => p.occasionIds.includes(query.occasionId));
    }
    if (typeof query?.featured === "boolean") {
        result = result.filter((p) => p.featured === query.featured);
    }
    if (query?.search?.trim()) {
        const q = (0, digits_1.normalizePersianText)(query.search).toLowerCase();
        result = result.filter((p) => {
            const haystack = (0, digits_1.normalizePersianText)(`${p.name} ${p.shortDescription} ${p.fullDescription}`).toLowerCase();
            return haystack.includes(q);
        });
    }
    return result.sort((a, b) => a.sortOrder - b.sortOrder);
}
function createMockRepositories() {
    return {
        catalog: {
            async getProducts(query) {
                return structuredClone(filterProducts(query));
            },
            async getProductById(id) {
                const found = mock_1.mockProducts.find((p) => p.id === id);
                return found ? structuredClone(found) : null;
            },
            async getProductBySlug(slug) {
                const found = mock_1.mockProducts.find((p) => p.slug === slug);
                return found ? structuredClone(found) : null;
            },
            async getOccasions(includeInactive = false) {
                const list = includeInactive
                    ? mock_1.mockOccasions
                    : mock_1.mockOccasions.filter((o) => o.active);
                return structuredClone([...list].sort((a, b) => a.sortOrder - b.sortOrder));
            },
        },
        wrapping: {
            async getWrappingSets(includeInactive = false) {
                const list = includeInactive
                    ? mock_1.mockWrappingSets
                    : mock_1.mockWrappingSets.filter((w) => w.active);
                return structuredClone([...list].sort((a, b) => a.sortOrder - b.sortOrder));
            },
            async getWrappingSetById(id) {
                const found = mock_1.mockWrappingSets.find((w) => w.id === id);
                return found ? structuredClone(found) : null;
            },
        },
        shipping: {
            async getProvinces() {
                return structuredClone(mock_1.mockProvinces);
            },
            async getCities(provinceId) {
                const list = provinceId
                    ? mock_1.mockCities.filter((c) => c.provinceId === provinceId && c.active)
                    : mock_1.mockCities.filter((c) => c.active);
                return structuredClone(list);
            },
            async getShippingSettings() {
                return structuredClone(mock_1.mockShippingSettings);
            },
        },
        orders: {
            async getOrdersByCustomer(customerId) {
                return structuredClone(mock_1.mockOrders.filter((o) => o.customerId === customerId));
            },
            async getAllOrders() {
                return structuredClone(mock_1.mockOrders);
            },
            async getOrderById(id) {
                const found = mock_1.mockOrders.find((o) => o.id === id);
                return found ? structuredClone(found) : null;
            },
        },
        reviews: {
            async getApprovedReviewsByProduct(productId) {
                return structuredClone(mock_1.mockReviews.filter((r) => r.productId === productId && r.status === "approved"));
            },
            async getReviewsByCustomer(customerId) {
                return structuredClone(mock_1.mockReviews.filter((r) => r.customerId === customerId));
            },
            async getAllReviews() {
                return structuredClone(mock_1.mockReviews);
            },
        },
        customers: {
            async getCustomerById(id) {
                const found = mock_1.mockCustomers.find((c) => c.id === id);
                return found ? structuredClone(found) : null;
            },
            async getCustomerByPhone(phone) {
                const normalized = (0, digits_1.normalizeIranianMobile)(phone);
                const found = mock_1.mockCustomers.find((c) => (0, digits_1.normalizeIranianMobile)(c.phone) === normalized);
                return found ? structuredClone(found) : null;
            },
            async getAllCustomers() {
                return structuredClone(mock_1.mockCustomers);
            },
            async getNotificationsByCustomer(customerId) {
                return structuredClone(mock_1.mockNotifications.filter((n) => n.customerId === customerId));
            },
        },
        content: {
            async getPromotions() {
                return structuredClone(mock_1.mockPromotions);
            },
            async findPromotionByCode(code) {
                const normalized = (0, digits_1.normalizePersianText)(code).toUpperCase();
                const found = mock_1.mockPromotions.find((p) => (0, digits_1.normalizePersianText)(p.code).toUpperCase() === normalized);
                return found ? structuredClone(found) : null;
            },
            async getHomepageBanners() {
                return structuredClone([...mock_1.mockHomepageBanners]
                    .filter((b) => b.active)
                    .sort((a, b) => a.sortOrder - b.sortOrder));
            },
            async getHomepageSections() {
                return structuredClone([...mock_1.mockHomepageSections].sort((a, b) => a.sortOrder - b.sortOrder));
            },
            async getFaqs() {
                return structuredClone([...mock_1.mockFaqs]
                    .filter((f) => f.active)
                    .sort((a, b) => a.sortOrder - b.sortOrder));
            },
            async getStoreProfileSettings() {
                return structuredClone(mock_1.mockStoreProfileSettings);
            },
        },
    };
}
