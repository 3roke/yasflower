import {
  mockCities,
  mockCustomers,
  mockFaqs,
  mockHomepageBanners,
  mockHomepageSections,
  mockNotifications,
  mockOccasions,
  mockOrders,
  mockProducts,
  mockPromotions,
  mockProvinces,
  mockReviews,
  mockShippingSettings,
  mockStoreProfileSettings,
  mockWrappingSets,
} from "@/data/mock";
import { normalizeIranianMobile, normalizePersianText } from "@/lib/digits";
import type { ProductQuery, StoreRepositories } from "./types";

function filterProducts(query?: ProductQuery) {
  let result = [...mockProducts];

  if (!query?.includeInactive) {
    result = result.filter((p) => p.status === "active");
  }
  if (query?.type) {
    result = result.filter((p) => p.type === query.type);
  }
  if (query?.occasionId) {
    result = result.filter((p) => p.occasionIds.includes(query.occasionId!));
  }
  if (typeof query?.featured === "boolean") {
    result = result.filter((p) => p.featured === query.featured);
  }
  if (query?.search?.trim()) {
    const q = normalizePersianText(query.search).toLowerCase();
    result = result.filter((p) => {
      const haystack = normalizePersianText(
        `${p.name} ${p.shortDescription} ${p.fullDescription}`,
      ).toLowerCase();
      return haystack.includes(q);
    });
  }

  return result.sort((a, b) => a.sortOrder - b.sortOrder);
}

export function createMockRepositories(): StoreRepositories {
  return {
    catalog: {
      async getProducts(query) {
        return structuredClone(filterProducts(query));
      },
      async getProductById(id) {
        const found = mockProducts.find((p) => p.id === id);
        return found ? structuredClone(found) : null;
      },
      async getProductBySlug(slug) {
        const found = mockProducts.find((p) => p.slug === slug);
        return found ? structuredClone(found) : null;
      },
      async getOccasions(includeInactive = false) {
        const list = includeInactive
          ? mockOccasions
          : mockOccasions.filter((o) => o.active);
        return structuredClone(
          [...list].sort((a, b) => a.sortOrder - b.sortOrder),
        );
      },
    },
    wrapping: {
      async getWrappingSets(includeInactive = false) {
        const list = includeInactive
          ? mockWrappingSets
          : mockWrappingSets.filter((w) => w.active);
        return structuredClone(
          [...list].sort((a, b) => a.sortOrder - b.sortOrder),
        );
      },
      async getWrappingSetById(id) {
        const found = mockWrappingSets.find((w) => w.id === id);
        return found ? structuredClone(found) : null;
      },
    },
    shipping: {
      async getProvinces() {
        return structuredClone(mockProvinces);
      },
      async getCities(provinceId) {
        const list = provinceId
          ? mockCities.filter((c) => c.provinceId === provinceId && c.active)
          : mockCities.filter((c) => c.active);
        return structuredClone(list);
      },
      async getShippingSettings() {
        return structuredClone(mockShippingSettings);
      },
    },
    orders: {
      async getOrdersByCustomer(customerId) {
        return structuredClone(
          mockOrders.filter((o) => o.customerId === customerId),
        );
      },
      async getAllOrders() {
        return structuredClone(mockOrders);
      },
      async getOrderById(id) {
        const found = mockOrders.find((o) => o.id === id);
        return found ? structuredClone(found) : null;
      },
    },
    reviews: {
      async getApprovedReviewsByProduct(productId) {
        return structuredClone(
          mockReviews.filter(
            (r) => r.productId === productId && r.status === "approved",
          ),
        );
      },
      async getReviewsByCustomer(customerId) {
        return structuredClone(
          mockReviews.filter((r) => r.customerId === customerId),
        );
      },
      async getAllReviews() {
        return structuredClone(mockReviews);
      },
    },
    customers: {
      async getCustomerById(id) {
        const found = mockCustomers.find((c) => c.id === id);
        return found ? structuredClone(found) : null;
      },
      async getCustomerByPhone(phone) {
        const normalized = normalizeIranianMobile(phone);
        const found = mockCustomers.find(
          (c) => normalizeIranianMobile(c.phone) === normalized,
        );
        return found ? structuredClone(found) : null;
      },
      async getAllCustomers() {
        return structuredClone(mockCustomers);
      },
      async getNotificationsByCustomer(customerId) {
        return structuredClone(
          mockNotifications.filter((n) => n.customerId === customerId),
        );
      },
    },
    content: {
      async getPromotions() {
        return structuredClone(mockPromotions);
      },
      async findPromotionByCode(code) {
        const normalized = normalizePersianText(code).toUpperCase();
        const found = mockPromotions.find(
          (p) => normalizePersianText(p.code).toUpperCase() === normalized,
        );
        return found ? structuredClone(found) : null;
      },
      async getHomepageBanners() {
        return structuredClone(
          [...mockHomepageBanners]
            .filter((b) => b.active)
            .sort((a, b) => a.sortOrder - b.sortOrder),
        );
      },
      async getHomepageSections() {
        return structuredClone(
          [...mockHomepageSections].sort((a, b) => a.sortOrder - b.sortOrder),
        );
      },
      async getFaqs() {
        return structuredClone(
          [...mockFaqs]
            .filter((f) => f.active)
            .sort((a, b) => a.sortOrder - b.sortOrder),
        );
      },
      async getStoreProfileSettings() {
        return structuredClone(mockStoreProfileSettings);
      },
    },
  };
}
