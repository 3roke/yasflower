/** Integer Iranian Toman (never float, never Rial). */
export type Toman = number;

/** ISO-8601 UTC timestamp string. Display formatted in Jalali via `lib/format`. */
export type ISODateString = string;

export type EntityStatus = "active" | "draft" | "archived";

export type AvailabilityStatus =
  | "in_stock"
  | "limited"
  | "out_of_stock"
  | "seasonal_unavailable";

export interface ProductImage {
  id: string;
  /** `null` when image is not supplied yet (placeholder rendered in UI). */
  url: string | null;
  alt: string;
  isPrimary?: boolean;
}

export interface SeoFields {
  title?: string;
  description?: string;
}

export interface Occasion {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  imageUrl: string | null;
  featured: boolean;
  active: boolean;
  sortOrder: number;
}
