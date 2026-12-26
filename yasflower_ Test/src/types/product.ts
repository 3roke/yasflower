import type {
  AvailabilityStatus,
  EntityStatus,
  ISODateString,
  ProductImage,
  SeoFields,
  Toman,
} from "./common";

export type ProductType =
  | "ready_bouquet"
  | "flower_stem"
  | "greeting_card"
  | "plush_toy";

interface BaseProduct {
  id: string;
  slug: string;
  type: ProductType;
  name: string;
  shortDescription: string;
  fullDescription: string;
  images: ProductImage[];
  occasionIds: string[];
  relatedProductIds: string[];
  featured: boolean;
  bestseller?: boolean;
  isNew?: boolean;
  status: EntityStatus;
  sortOrder: number;
  seo?: SeoFields;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface ReadyBouquetColorDot {
  name: string;
  hex: string;
}

/**
 * Finished florist-designed bouquet with FIXED wrapping.
 * Customers may NEVER change paper/ribbon on a ready_bouquet.
 */
export interface ReadyBouquetProduct extends BaseProduct {
  type: "ready_bouquet";
  price: Toman;
  compareAtPrice?: Toman;
  stock: number;
  availability: AvailabilityStatus;
  flowerContents: string[];
  flowerColors: ReadyBouquetColorDot[];
  approxStemCount?: number;
  dimensions?: string;
  fixedWrappingDescription: string;
  preparationTimeLabel: string;
  careInstructions?: string;
}

export interface FlowerColorVariant {
  id: string;
  name: string;
  hex: string;
  stock: number;
  availability: AvailabilityStatus;
  /** Optional override price per stem; falls back to flower.basePricePerStem. */
  priceOverride?: Toman;
  imageUrl: string | null;
  active: boolean;
}

/**
 * Loose individual stem flower used in the custom bouquet builder.
 */
export interface FlowerStemProduct extends BaseProduct {
  type: "flower_stem";
  basePricePerStem: Toman;
  compareAtPricePerStem?: Toman;
  colors: FlowerColorVariant[];
  minQuantity: number;
  maxQuantity: number;
  seasonalNote?: string;
  preparationNote?: string;
  careInstructions?: string;
}

/**
 * Predefined greeting card.
 * Customers never type a card message, and cards CANNOT be sold alone (Q8).
 */
export interface GreetingCardProduct extends BaseProduct {
  type: "greeting_card";
  price: Toman;
  compareAtPrice?: Toman;
  stock: number;
  availability: AvailabilityStatus;
  primaryOccasionId: string;
  predefinedMessage: string;
  dimensions?: string;
}

/**
 * Plush toy gift — allowed standalone OR as an add-on to flowers/cards (Q8).
 */
export interface PlushToyProduct extends BaseProduct {
  type: "plush_toy";
  price: Toman;
  compareAtPrice?: Toman;
  stock: number;
  availability: AvailabilityStatus;
  sizeLabel: string;
  material: string;
}

export type Product =
  | ReadyBouquetProduct
  | FlowerStemProduct
  | GreetingCardProduct
  | PlushToyProduct;

/**
 * Separate entity for paired paper + ribbon colour SETS (Q5, Q6).
 * Attached ONLY to a CustomBouquetGroup — never sold as a standalone Product.
 */
export interface WrappingSet {
  id: string;
  name: string;
  colorName: string;
  colorHex: string;
  paperDescription: string;
  ribbonDescription: string;
  price: Toman;
  stock: number;
  availability: AvailabilityStatus;
  previewImageUrl: string | null;
  active: boolean;
  sortOrder: number;
}
