import type { Product } from "@/types";
import { mockCards } from "./cards";
import {
  mockFaqs,
  mockHomepageBanners,
  mockHomepageSections,
  mockPromotions,
  mockStoreProfileSettings,
} from "./content";
import { mockCustomers, mockNotifications } from "./customers";
import { mockFlowers } from "./flowers";
import { mockOccasions } from "./occasions";
import { mockOrders } from "./orders";
import { mockPlushToys } from "./plush-toys";
import { mockReadyBouquets } from "./ready-bouquets";
import { mockReviews } from "./reviews";
import { mockCities, mockProvinces, mockShippingSettings } from "./shipping";
import { mockWrappingSets } from "./wrapping-sets";

/**
 * Isolated mock dataset bundle.
 * NEVER import this from UI components — consume through `src/services`.
 */
export const mockProducts: Product[] = [
  ...mockReadyBouquets,
  ...mockFlowers,
  ...mockCards,
  ...mockPlushToys,
];

export {
  mockCards,
  mockCities,
  mockCustomers,
  mockFaqs,
  mockFlowers,
  mockHomepageBanners,
  mockHomepageSections,
  mockNotifications,
  mockOccasions,
  mockOrders,
  mockPlushToys,
  mockPromotions,
  mockProvinces,
  mockReadyBouquets,
  mockReviews,
  mockShippingSettings,
  mockStoreProfileSettings,
  mockWrappingSets,
};
