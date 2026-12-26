"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEmptyRepositories = createEmptyRepositories;
const business_1 = require("@/config/business");
const brand_1 = require("@/config/brand");
const emptyShippingSettings = {
    bukanCourierFeeToman: business_1.businessConfig.delivery.methods.bukan_courier.defaultFeeToman ?? 80_000,
    pishtazDefaultFeeToman: business_1.businessConfig.delivery.methods.pishtaz_post.defaultFeeToman ?? 120_000,
    postTariffGroups: [],
    cityPostFeeOverrides: {},
    methods: {
        in_store_pickup: { ...business_1.businessConfig.delivery.methods.in_store_pickup },
        bukan_courier: { ...business_1.businessConfig.delivery.methods.bukan_courier },
        pishtaz_post: { ...business_1.businessConfig.delivery.methods.pishtaz_post },
        tipax_cod: { ...business_1.businessConfig.delivery.methods.tipax_cod },
    },
    minLeadTimeHours: business_1.businessConfig.delivery.scheduling.minLeadTimeHours,
    timeSlots: business_1.businessConfig.delivery.scheduling.defaultTimeSlots.map((s) => ({
        ...s,
    })),
    pickupAddressFa: brand_1.brandConfig.contact.addressLabelFa,
    pickupInstructionsFa: "",
};
const emptyStoreProfile = {
    storeName: brand_1.brandConfig.name,
    phoneLabelFa: brand_1.brandConfig.contact.phoneLabelFa,
    addressLabelFa: brand_1.brandConfig.contact.addressLabelFa,
    workingHoursFa: brand_1.brandConfig.contact.workingHoursFa,
    deliveryNoticeStripFa: "",
    isPlaceholder: true,
};
/**
 * Empty data adapter for `NEXT_PUBLIC_DATA_SOURCE=empty` to verify empty states.
 */
function createEmptyRepositories() {
    return {
        catalog: {
            async getProducts() {
                return [];
            },
            async getProductById() {
                return null;
            },
            async getProductBySlug() {
                return null;
            },
            async getOccasions() {
                return [];
            },
        },
        wrapping: {
            async getWrappingSets() {
                return [];
            },
            async getWrappingSetById() {
                return null;
            },
        },
        shipping: {
            async getProvinces() {
                return [];
            },
            async getCities() {
                return [];
            },
            async getShippingSettings() {
                return structuredClone(emptyShippingSettings);
            },
        },
        orders: {
            async getOrdersByCustomer() {
                return [];
            },
            async getAllOrders() {
                return [];
            },
            async getOrderById() {
                return null;
            },
        },
        reviews: {
            async getApprovedReviewsByProduct() {
                return [];
            },
            async getReviewsByCustomer() {
                return [];
            },
            async getAllReviews() {
                return [];
            },
        },
        customers: {
            async getCustomerById() {
                return null;
            },
            async getCustomerByPhone() {
                return null;
            },
            async getAllCustomers() {
                return [];
            },
            async getNotificationsByCustomer() {
                return [];
            },
        },
        content: {
            async getPromotions() {
                return [];
            },
            async findPromotionByCode() {
                return null;
            },
            async getHomepageBanners() {
                return [];
            },
            async getHomepageSections() {
                return [];
            },
            async getFaqs() {
                return [];
            },
            async getStoreProfileSettings() {
                return structuredClone(emptyStoreProfile);
            },
        },
    };
}
