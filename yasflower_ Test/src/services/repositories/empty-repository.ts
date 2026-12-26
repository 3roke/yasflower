import { businessConfig } from "@/config/business";
import { brandConfig } from "@/config/brand";
import type { ShippingSettings, StoreProfileSettings } from "@/types";
import type { StoreRepositories } from "./types";

const emptyShippingSettings: ShippingSettings = {
  bukanCourierFeeToman:
    businessConfig.delivery.methods.bukan_courier.defaultFeeToman ?? 80_000,
  pishtazDefaultFeeToman:
    businessConfig.delivery.methods.pishtaz_post.defaultFeeToman ?? 120_000,
  postTariffGroups: [],
  cityPostFeeOverrides: {},
  methods: {
    in_store_pickup: { ...businessConfig.delivery.methods.in_store_pickup },
    bukan_courier: { ...businessConfig.delivery.methods.bukan_courier },
    pishtaz_post: { ...businessConfig.delivery.methods.pishtaz_post },
    tipax_cod: { ...businessConfig.delivery.methods.tipax_cod },
  },
  minLeadTimeHours: businessConfig.delivery.scheduling.minLeadTimeHours,
  timeSlots: businessConfig.delivery.scheduling.defaultTimeSlots.map((s) => ({
    ...s,
  })),
  pickupAddressFa: brandConfig.contact.addressLabelFa,
  pickupInstructionsFa: "",
};

const emptyStoreProfile: StoreProfileSettings = {
  storeName: brandConfig.name,
  phoneLabelFa: brandConfig.contact.phoneLabelFa,
  addressLabelFa: brandConfig.contact.addressLabelFa,
  workingHoursFa: brandConfig.contact.workingHoursFa,
  deliveryNoticeStripFa: "",
  isPlaceholder: true,
};

/**
 * Empty data adapter for `NEXT_PUBLIC_DATA_SOURCE=empty` to verify empty states.
 */
export function createEmptyRepositories(): StoreRepositories {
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
