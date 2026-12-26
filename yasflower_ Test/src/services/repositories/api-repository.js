"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiNotConfiguredError = void 0;
exports.createApiRepositories = createApiRepositories;
class ApiNotConfiguredError extends Error {
    constructor(operation) {
        super(`API data source is not connected yet (called: ${operation}). Set NEXT_PUBLIC_DATA_SOURCE=mock for frontend demo mode.`);
        this.name = "ApiNotConfiguredError";
    }
}
exports.ApiNotConfiguredError = ApiNotConfiguredError;
function unimplemented(operation) {
    throw new ApiNotConfiguredError(operation);
}
/**
 * Typed backend stub for `NEXT_PUBLIC_DATA_SOURCE=api`.
 * Replace each method with real authenticated API calls during backend integration.
 */
function createApiRepositories() {
    return {
        catalog: {
            async getProducts() {
                return unimplemented("catalog.getProducts");
            },
            async getProductById() {
                return unimplemented("catalog.getProductById");
            },
            async getProductBySlug() {
                return unimplemented("catalog.getProductBySlug");
            },
            async getOccasions() {
                return unimplemented("catalog.getOccasions");
            },
        },
        wrapping: {
            async getWrappingSets() {
                return unimplemented("wrapping.getWrappingSets");
            },
            async getWrappingSetById() {
                return unimplemented("wrapping.getWrappingSetById");
            },
        },
        shipping: {
            async getProvinces() {
                return unimplemented("shipping.getProvinces");
            },
            async getCities() {
                return unimplemented("shipping.getCities");
            },
            async getShippingSettings() {
                return unimplemented("shipping.getShippingSettings");
            },
        },
        orders: {
            async getOrdersByCustomer() {
                return unimplemented("orders.getOrdersByCustomer");
            },
            async getAllOrders() {
                return unimplemented("orders.getAllOrders");
            },
            async getOrderById() {
                return unimplemented("orders.getOrderById");
            },
        },
        reviews: {
            async getApprovedReviewsByProduct() {
                return unimplemented("reviews.getApprovedReviewsByProduct");
            },
            async getReviewsByCustomer() {
                return unimplemented("reviews.getReviewsByCustomer");
            },
            async getAllReviews() {
                return unimplemented("reviews.getAllReviews");
            },
        },
        customers: {
            async getCustomerById() {
                return unimplemented("customers.getCustomerById");
            },
            async getCustomerByPhone() {
                return unimplemented("customers.getCustomerByPhone");
            },
            async getAllCustomers() {
                return unimplemented("customers.getAllCustomers");
            },
            async getNotificationsByCustomer() {
                return unimplemented("customers.getNotificationsByCustomer");
            },
        },
        content: {
            async getPromotions() {
                return unimplemented("content.getPromotions");
            },
            async findPromotionByCode() {
                return unimplemented("content.findPromotionByCode");
            },
            async getHomepageBanners() {
                return unimplemented("content.getHomepageBanners");
            },
            async getHomepageSections() {
                return unimplemented("content.getHomepageSections");
            },
            async getFaqs() {
                return unimplemented("content.getFaqs");
            },
            async getStoreProfileSettings() {
                return unimplemented("content.getStoreProfileSettings");
            },
        },
    };
}
