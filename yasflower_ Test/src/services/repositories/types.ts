import type {
  City,
  CustomerNotification,
  CustomerProfile,
  FaqItem,
  HomepageBanner,
  HomepageSectionConfig,
  Occasion,
  Order,
  Product,
  ProductReview,
  ProductType,
  Promotion,
  Province,
  ShippingSettings,
  StoreProfileSettings,
  WrappingSet,
} from "@/types";

export interface ProductQuery {
  type?: ProductType;
  occasionId?: string;
  search?: string;
  featured?: boolean;
  includeInactive?: boolean;
}

export interface CatalogRepository {
  getProducts(query?: ProductQuery): Promise<Product[]>;
  getProductById(id: string): Promise<Product | null>;
  getProductBySlug(slug: string): Promise<Product | null>;
  getOccasions(includeInactive?: boolean): Promise<Occasion[]>;
}

export interface WrappingRepository {
  getWrappingSets(includeInactive?: boolean): Promise<WrappingSet[]>;
  getWrappingSetById(id: string): Promise<WrappingSet | null>;
}

export interface ShippingRepository {
  getProvinces(): Promise<Province[]>;
  getCities(provinceId?: string): Promise<City[]>;
  getShippingSettings(): Promise<ShippingSettings>;
}

export interface OrderRepository {
  getOrdersByCustomer(customerId: string): Promise<Order[]>;
  getAllOrders(): Promise<Order[]>;
  getOrderById(id: string): Promise<Order | null>;
}

export interface ReviewRepository {
  getApprovedReviewsByProduct(productId: string): Promise<ProductReview[]>;
  getReviewsByCustomer(customerId: string): Promise<ProductReview[]>;
  getAllReviews(): Promise<ProductReview[]>;
}

export interface CustomerRepository {
  getCustomerById(id: string): Promise<CustomerProfile | null>;
  getCustomerByPhone(phone: string): Promise<CustomerProfile | null>;
  getAllCustomers(): Promise<CustomerProfile[]>;
  getNotificationsByCustomer(customerId: string): Promise<CustomerNotification[]>;
}

export interface ContentRepository {
  getPromotions(): Promise<Promotion[]>;
  findPromotionByCode(code: string): Promise<Promotion | null>;
  getHomepageBanners(): Promise<HomepageBanner[]>;
  getHomepageSections(): Promise<HomepageSectionConfig[]>;
  getFaqs(): Promise<FaqItem[]>;
  getStoreProfileSettings(): Promise<StoreProfileSettings>;
}

export interface StoreRepositories {
  catalog: CatalogRepository;
  wrapping: WrappingRepository;
  shipping: ShippingRepository;
  orders: OrderRepository;
  reviews: ReviewRepository;
  customers: CustomerRepository;
  content: ContentRepository;
}
