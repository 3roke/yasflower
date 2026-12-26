import { isProductOrderable } from "@/lib/availability";
import { normalizePersianText, toEnglishDigits } from "@/lib/digits";
import type { Occasion, Product, ProductType, Toman } from "@/types";

export type CatalogListingKind =
  | "ready_bouquet"
  | "flower_stem"
  | "plush_toy"
  | "greeting_card"
  | "gifts"
  | "occasion"
  | "search";

export type CatalogSortKey =
  | "recommended"
  | "newest"
  | "price_asc"
  | "price_desc";

export type PlushSizeBucket = "small" | "medium" | "large";

export interface CatalogSortOption {
  value: CatalogSortKey;
  label: string;
  shortLabel: string;
}

export const CATALOG_SORT_OPTIONS: CatalogSortOption[] = [
  { value: "recommended", label: "پیشنهادی فروشگاه", shortLabel: "پیشنهادی" },
  { value: "newest", label: "جدیدترین", shortLabel: "جدیدترین" },
  { value: "price_asc", label: "ارزان‌ترین", shortLabel: "ارزان‌ترین" },
  { value: "price_desc", label: "گران‌ترین", shortLabel: "گران‌ترین" },
];

export interface FilterCapabilities {
  showOccasion: boolean;
  showColor: boolean;
  showFlowerType: boolean;
  showPrepTime: boolean;
  showPlushSize: boolean;
  showMaterial: boolean;
  showPriceRange: boolean;
  showAvailableOnly: boolean;
  showDiscountOnly: boolean;
  showBestsellerOnly: boolean;
  showFreeOnly: boolean;
}

export interface PriceDomain {
  min: Toman;
  max: Toman;
  step: Toman;
}

export interface ColorFilterOption {
  name: string;
  hex: string;
  count: number;
}

export interface SimpleFilterOption {
  id: string;
  labelFa: string;
  count: number;
}

export interface PlushSizeFilterOption {
  id: PlushSizeBucket;
  labelFa: string;
  count: number;
}

export interface ListingFilterState {
  q: string;
  type: string;
  occasion: string;
  color: string;
  flowerType: string;
  prep: string;
  size: string;
  material: string;
  minPrice: Toman | null;
  maxPrice: Toman | null;
  available: boolean;
  discount: boolean;
  bestseller: boolean;
  free: boolean;
  sort: CatalogSortKey;
  page: number;
}

export const DEFAULT_LISTING_FILTER_STATE: ListingFilterState = {
  q: "",
  type: "all",
  occasion: "",
  color: "",
  flowerType: "",
  prep: "",
  size: "",
  material: "",
  minPrice: null,
  maxPrice: null,
  available: false,
  discount: false,
  bestseller: false,
  free: false,
  sort: "recommended",
  page: 1,
};

const VALID_SORT_KEYS = new Set<CatalogSortKey>([
  "recommended",
  "newest",
  "price_asc",
  "price_desc",
]);

const VALID_PRODUCT_TYPES = new Set<ProductType>([
  "ready_bouquet",
  "flower_stem",
  "plush_toy",
  "greeting_card",
]);

const PLUSH_SIZE_LABELS: Record<PlushSizeBucket, string> = {
  small: "کوچک (تا ۲۵ سانتی‌متر)",
  medium: "متوسط (۲۵ تا ۳۵ سانتی‌متر)",
  large: "بزرگ (بالای ۳۵ سانتی‌متر)",
};

const BOUQUET_FLOWER_FAMILIES: Array<{ id: string; labelFa: string; keywords: string[] }> = [
  { id: "rose", labelFa: "رز", keywords: ["رز"] },
  { id: "tulip", labelFa: "لاله", keywords: ["لاله"] },
  { id: "lily", labelFa: "لیلیوم", keywords: ["لیلیوم"] },
  { id: "lisianthus", labelFa: "لیسانتوس", keywords: ["لیسانتوس"] },
  { id: "daisy", labelFa: "بابونه و داوودی", keywords: ["بابونه", "داوودی"] },
  { id: "carnation", labelFa: "میخک", keywords: ["میخک"] },
  { id: "orchid", labelFa: "ارکیده", keywords: ["ارکیده"] },
  { id: "peony", labelFa: "پیونی", keywords: ["پیونی"] },
  { id: "eucalyptus", labelFa: "اکالیپتوس و سبزه", keywords: ["اکالیپتوس", "روسکوس", "سبزه", "مونسترا"] },
];

const PREP_TIME_OPTIONS: Array<{ id: string; labelFa: string }> = [
  { id: "fast", labelFa: "آماده‌سازی سریع (تا ۲ ساعت)" },
  { id: "standard", labelFa: "استاندارد (۲ تا ۳ ساعت)" },
];

const PLUSH_MATERIAL_FAMILIES: Array<{ id: string; labelFa: string; keywords: string[] }> = [
  { id: "velvet", labelFa: "مخمل نرم", keywords: ["مخمل"] },
  { id: "teddy", labelFa: "تدی پشمالو", keywords: ["تدی"] },
  { id: "polyester", labelFa: "پلی‌استر ضدحساسیت", keywords: ["پلی‌استر", "الیاف", "ضدحساسیت"] },
];

export function resolveEffectiveType(
  kind: CatalogListingKind,
  activeTypeFilter: string,
): ProductType | "mixed" {
  if (
    kind === "ready_bouquet" ||
    kind === "flower_stem" ||
    kind === "plush_toy" ||
    kind === "greeting_card"
  ) {
    return kind;
  }
  if (VALID_PRODUCT_TYPES.has(activeTypeFilter as ProductType)) {
    return activeTypeFilter as ProductType;
  }
  return "mixed";
}

/**
 * Returns strictly the filters that make sense for the current listing & active type.
 * Irrelevant filters are hidden AND stripped from URLs when switching types.
 */
export function getFilterCapabilities(
  kind: CatalogListingKind,
  activeTypeFilter = "all",
): FilterCapabilities {
  const effective = resolveEffectiveType(kind, activeTypeFilter);
  const showOccasion = kind !== "occasion";

  switch (effective) {
    case "ready_bouquet":
      return {
        showOccasion,
        showColor: true,
        showFlowerType: true,
        showPrepTime: true,
        showPlushSize: false,
        showMaterial: false,
        showPriceRange: true,
        showAvailableOnly: true,
        showDiscountOnly: true,
        showBestsellerOnly: true,
        showFreeOnly: false,
      };
    case "flower_stem":
      return {
        showOccasion,
        showColor: true,
        showFlowerType: false,
        showPrepTime: false,
        showPlushSize: false,
        showMaterial: false,
        showPriceRange: true,
        showAvailableOnly: true,
        showDiscountOnly: true,
        showBestsellerOnly: true,
        showFreeOnly: false,
      };
    case "plush_toy":
      return {
        showOccasion,
        showColor: false,
        showFlowerType: false,
        showPrepTime: false,
        showPlushSize: true,
        showMaterial: true,
        showPriceRange: true,
        showAvailableOnly: true,
        showDiscountOnly: true,
        showBestsellerOnly: true,
        showFreeOnly: false,
      };
    case "greeting_card":
      return {
        showOccasion,
        showColor: false,
        showFlowerType: false,
        showPrepTime: false,
        showPlushSize: false,
        showMaterial: false,
        showPriceRange: false,
        showAvailableOnly: true,
        showDiscountOnly: false,
        showBestsellerOnly: false,
        showFreeOnly: true,
      };
    default:
      return {
        showOccasion,
        showColor: false,
        showFlowerType: false,
        showPrepTime: false,
        showPlushSize: false,
        showMaterial: false,
        showPriceRange: true,
        showAvailableOnly: true,
        showDiscountOnly: true,
        showBestsellerOnly: true,
        showFreeOnly: false,
      };
  }
}

export function getProductDisplayPrice(product: Product): Toman {
  return product.type === "flower_stem" ? product.basePricePerStem : product.price;
}

/**
 * Dynamically adapts slider min, max, and step to the visible products in the current listing/type.
 */
export function computePriceDomain(products: Product[]): PriceDomain {
  const prices = products
    .map((p) => getProductDisplayPrice(p))
    .filter((p) => Number.isFinite(p) && p >= 0);

  if (prices.length === 0) {
    return { min: 0, max: 0, step: 10_000 };
  }

  const rawMin = Math.min(...prices);
  const rawMax = Math.max(...prices);
  if (rawMax <= rawMin) {
    return { min: rawMin, max: rawMax, step: 10_000 };
  }

  const span = rawMax - rawMin;
  let step = 50_000;
  if (span <= 150_000) {
    step = 5_000;
  } else if (span <= 500_000) {
    step = 10_000;
  } else if (span <= 1_500_000) {
    step = 25_000;
  }

  const min = Math.floor(rawMin / step) * step;
  const max = Math.ceil(rawMax / step) * step;
  return { min: Math.max(0, min), max: Math.max(min, max), step };
}

export function hasProductDiscount(product: Product): boolean {
  if (product.type === "flower_stem") {
    return (
      typeof product.compareAtPricePerStem === "number" &&
      product.compareAtPricePerStem > product.basePricePerStem
    );
  }
  return (
    typeof product.compareAtPrice === "number" &&
    product.compareAtPrice > product.price
  );
}

export function getPlushSizeBucket(sizeLabel: string): PlushSizeBucket | null {
  const normalized = toEnglishDigits(sizeLabel);
  const match = /\d+/.exec(normalized);
  if (!match) return null;
  const cm = Number(match[0]);
  if (cm <= 25) return "small";
  if (cm <= 35) return "medium";
  return "large";
}

function getBouquetPrepBucket(prepLabel?: string): string | null {
  if (!prepLabel) return null;
  const normalized = toEnglishDigits(prepLabel);
  if (normalized.includes("تا 3") || normalized.includes("3 ساعت") || normalized.includes("۳")) {
    return "standard";
  }
  return "fast";
}

export function extractColorOptions(products: Product[]): ColorFilterOption[] {
  const map = new Map<string, { hex: string; count: number }>();

  for (const product of products) {
    const seen = new Set<string>();
    if (product.type === "ready_bouquet") {
      for (const dot of product.flowerColors) {
        if (seen.has(dot.name)) continue;
        seen.add(dot.name);
        const existing = map.get(dot.name);
        if (existing) existing.count += 1;
        else map.set(dot.name, { hex: dot.hex, count: 1 });
      }
    } else if (product.type === "flower_stem") {
      for (const color of product.colors) {
        if (!color.active || seen.has(color.name)) continue;
        seen.add(color.name);
        const existing = map.get(color.name);
        if (existing) existing.count += 1;
        else map.set(color.name, { hex: color.hex, count: 1 });
      }
    }
  }

  return Array.from(map.entries())
    .map(([name, info]) => ({ name, hex: info.hex, count: info.count }))
    .sort((a, b) => b.count - a.count);
}

export function extractFlowerTypeOptions(products: Product[]): SimpleFilterOption[] {
  const counts = new Map<string, number>();
  for (const product of products) {
    if (product.type !== "ready_bouquet") continue;
    const contentNorm = normalizePersianText(product.flowerContents.join(" "));
    for (const family of BOUQUET_FLOWER_FAMILIES) {
      if (family.keywords.some((kw) => contentNorm.includes(normalizePersianText(kw)))) {
        counts.set(family.id, (counts.get(family.id) ?? 0) + 1);
      }
    }
  }
  return BOUQUET_FLOWER_FAMILIES
    .filter((f) => (counts.get(f.id) ?? 0) > 0)
    .map((f) => ({ id: f.id, labelFa: f.labelFa, count: counts.get(f.id) ?? 0 }));
}

export function extractPrepTimeOptions(products: Product[]): SimpleFilterOption[] {
  const counts = new Map<string, number>();
  for (const product of products) {
    if (product.type !== "ready_bouquet") continue;
    const bucket = getBouquetPrepBucket(product.preparationTimeLabel);
    if (!bucket) continue;
    counts.set(bucket, (counts.get(bucket) ?? 0) + 1);
  }
  return PREP_TIME_OPTIONS
    .filter((o) => (counts.get(o.id) ?? 0) > 0)
    .map((o) => ({ id: o.id, labelFa: o.labelFa, count: counts.get(o.id) ?? 0 }));
}

export function extractPlushSizeOptions(products: Product[]): PlushSizeFilterOption[] {
  const counts = new Map<PlushSizeBucket, number>();
  for (const product of products) {
    if (product.type !== "plush_toy") continue;
    const bucket = getPlushSizeBucket(product.sizeLabel);
    if (!bucket) continue;
    counts.set(bucket, (counts.get(bucket) ?? 0) + 1);
  }
  const order: PlushSizeBucket[] = ["small", "medium", "large"];
  return order
    .filter((id) => (counts.get(id) ?? 0) > 0)
    .map((id) => ({
      id,
      labelFa: PLUSH_SIZE_LABELS[id],
      count: counts.get(id) ?? 0,
    }));
}

export function extractPlushMaterialOptions(products: Product[]): SimpleFilterOption[] {
  const counts = new Map<string, number>();
  for (const product of products) {
    if (product.type !== "plush_toy") continue;
    const norm = normalizePersianText(product.material);
    for (const fam of PLUSH_MATERIAL_FAMILIES) {
      if (fam.keywords.some((kw) => norm.includes(normalizePersianText(kw)))) {
        counts.set(fam.id, (counts.get(fam.id) ?? 0) + 1);
      }
    }
  }
  return PLUSH_MATERIAL_FAMILIES
    .filter((f) => (counts.get(f.id) ?? 0) > 0)
    .map((f) => ({ id: f.id, labelFa: f.labelFa, count: counts.get(f.id) ?? 0 }));
}

export function getFlowerTypeLabel(id: string): string {
  return BOUQUET_FLOWER_FAMILIES.find((f) => f.id === id)?.labelFa ?? id;
}

export function getPrepTimeLabel(id: string): string {
  return PREP_TIME_OPTIONS.find((o) => o.id === id)?.labelFa ?? id;
}

export function getPlushMaterialLabel(id: string): string {
  return PLUSH_MATERIAL_FAMILIES.find((f) => f.id === id)?.labelFa ?? id;
}

export function getPlushSizeBucketLabel(bucket: string): string {
  if (bucket === "small" || bucket === "medium" || bucket === "large") {
    return PLUSH_SIZE_LABELS[bucket];
  }
  return bucket;
}

export function matchesSearchQuery(
  product: Product,
  query: string,
  occasionMap: Map<string, string>,
): boolean {
  const q = normalizePersianText(query);
  if (!q) return true;

  const parts: string[] = [product.name, product.shortDescription];
  for (const occId of product.occasionIds) {
    const name = occasionMap.get(occId);
    if (name) parts.push(name);
  }
  if (product.type === "ready_bouquet") {
    parts.push(...product.flowerContents);
    parts.push(...product.flowerColors.map((c) => c.name));
  } else if (product.type === "flower_stem") {
    parts.push(...product.colors.map((c) => c.name));
  } else if (product.type === "greeting_card") {
    parts.push(product.predefinedMessage);
  } else if (product.type === "plush_toy") {
    parts.push(product.sizeLabel, product.material);
  }

  return normalizePersianText(parts.join(" ")).includes(q);
}

function parseOptionalPrice(raw: string | null): Toman | null {
  if (!raw) return null;
  const n = Number(toEnglishDigits(raw));
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.floor(n);
}

export function parseListingParams(
  params: Pick<URLSearchParams, "get">,
  kind: CatalogListingKind,
): ListingFilterState {
  const rawType = params.get("type") ?? "all";
  const allowedTypes =
    kind === "gifts"
      ? new Set(["all", "plush_toy", "greeting_card"])
      : kind === "occasion" || kind === "search"
        ? new Set(["all", "ready_bouquet", "flower_stem", "plush_toy", "greeting_card"])
        : new Set(["all"]);
  const type = allowedTypes.has(rawType) ? rawType : "all";

  const caps = getFilterCapabilities(kind, type);
  const rawSort = params.get("sort") as CatalogSortKey | null;
  const sort: CatalogSortKey =
    rawSort && VALID_SORT_KEYS.has(rawSort) ? rawSort : "recommended";

  const rawPage = Number(params.get("page") ?? "1");
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;

  const minPrice = caps.showPriceRange ? parseOptionalPrice(params.get("minPrice")) : null;
  const maxPrice = caps.showPriceRange ? parseOptionalPrice(params.get("maxPrice")) : null;

  return {
    q: kind === "search" ? (params.get("q") ?? "").trim() : "",
    type,
    occasion: caps.showOccasion ? (params.get("occasion") ?? "").trim() : "",
    color: caps.showColor ? (params.get("color") ?? "").trim() : "",
    flowerType: caps.showFlowerType ? (params.get("flower") ?? "").trim() : "",
    prep: caps.showPrepTime ? (params.get("prep") ?? "").trim() : "",
    size: caps.showPlushSize ? (params.get("size") ?? "").trim() : "",
    material: caps.showMaterial ? (params.get("material") ?? "").trim() : "",
    minPrice,
    maxPrice:
      minPrice !== null && maxPrice !== null && maxPrice < minPrice
        ? minPrice
        : maxPrice,
    available: caps.showAvailableOnly && params.get("available") === "1",
    discount: caps.showDiscountOnly && params.get("discount") === "1",
    bestseller: caps.showBestsellerOnly && params.get("bestseller") === "1",
    free: caps.showFreeOnly && params.get("free") === "1",
    sort,
    page,
  };
}

export function buildListingQueryString(
  state: ListingFilterState,
  kind: CatalogListingKind,
): string {
  const caps = getFilterCapabilities(kind, state.type);
  const sp = new URLSearchParams();

  if (kind === "search" && state.q.trim()) sp.set("q", state.q.trim());
  if (
    (kind === "gifts" || kind === "occasion" || kind === "search") &&
    state.type !== "all"
  ) {
    sp.set("type", state.type);
  }
  if (caps.showOccasion && state.occasion) sp.set("occasion", state.occasion);
  if (caps.showColor && state.color) sp.set("color", state.color);
  if (caps.showFlowerType && state.flowerType) sp.set("flower", state.flowerType);
  if (caps.showPrepTime && state.prep) sp.set("prep", state.prep);
  if (caps.showPlushSize && state.size) sp.set("size", state.size);
  if (caps.showMaterial && state.material) sp.set("material", state.material);
  if (caps.showPriceRange && state.minPrice !== null) {
    sp.set("minPrice", String(state.minPrice));
  }
  if (caps.showPriceRange && state.maxPrice !== null) {
    sp.set("maxPrice", String(state.maxPrice));
  }
  if (caps.showAvailableOnly && state.available) sp.set("available", "1");
  if (caps.showDiscountOnly && state.discount) sp.set("discount", "1");
  if (caps.showBestsellerOnly && state.bestseller) sp.set("bestseller", "1");
  if (caps.showFreeOnly && state.free) sp.set("free", "1");
  if (state.sort !== "recommended") sp.set("sort", state.sort);
  if (state.page > 1) sp.set("page", String(state.page));

  return sp.toString();
}

export function applyCatalogFiltersAndSort(params: {
  products: Product[];
  state: ListingFilterState;
  kind: CatalogListingKind;
  occasions: Occasion[];
  lockedOccasionId?: string;
}): Product[] {
  const { products, state, kind, occasions, lockedOccasionId } = params;
  const occasionMap = new Map(occasions.map((o) => [o.id, o.name]));
  const occasionSlugToId = new Map(occasions.map((o) => [o.slug, o.id]));
  const caps = getFilterCapabilities(kind, state.type);

  const targetOccasionId = lockedOccasionId
    ? lockedOccasionId
    : caps.showOccasion && state.occasion
      ? occasionSlugToId.get(state.occasion) ?? state.occasion
      : null;

  const filtered = products.filter((product) => {
    if (
      (kind === "gifts" || kind === "occasion" || kind === "search") &&
      state.type !== "all" &&
      product.type !== state.type
    ) {
      return false;
    }

    if (targetOccasionId && !product.occasionIds.includes(targetOccasionId)) {
      return false;
    }

    if (kind === "search" && state.q && !matchesSearchQuery(product, state.q, occasionMap)) {
      return false;
    }

    if (caps.showColor && state.color) {
      const normalizedColor = normalizePersianText(state.color);
      if (product.type === "ready_bouquet") {
        const hit = product.flowerColors.some(
          (c) => normalizePersianText(c.name) === normalizedColor,
        );
        if (!hit) return false;
      } else if (product.type === "flower_stem") {
        const hit = product.colors.some(
          (c) => c.active && normalizePersianText(c.name) === normalizedColor,
        );
        if (!hit) return false;
      } else {
        return false;
      }
    }

    if (caps.showFlowerType && state.flowerType) {
      if (product.type !== "ready_bouquet") return false;
      const fam = BOUQUET_FLOWER_FAMILIES.find((f) => f.id === state.flowerType);
      if (fam) {
        const contentNorm = normalizePersianText(product.flowerContents.join(" "));
        if (!fam.keywords.some((kw) => contentNorm.includes(normalizePersianText(kw)))) {
          return false;
        }
      }
    }

    if (caps.showPrepTime && state.prep) {
      if (product.type !== "ready_bouquet") return false;
      if (getBouquetPrepBucket(product.preparationTimeLabel) !== state.prep) {
        return false;
      }
    }

    if (caps.showPlushSize && state.size) {
      if (product.type !== "plush_toy") return false;
      if (getPlushSizeBucket(product.sizeLabel) !== state.size) return false;
    }

    if (caps.showMaterial && state.material) {
      if (product.type !== "plush_toy") return false;
      const fam = PLUSH_MATERIAL_FAMILIES.find((f) => f.id === state.material);
      if (fam) {
        const norm = normalizePersianText(product.material);
        if (!fam.keywords.some((kw) => norm.includes(normalizePersianText(kw)))) {
          return false;
        }
      }
    }

    if (caps.showPriceRange && (state.minPrice !== null || state.maxPrice !== null)) {
      const price = getProductDisplayPrice(product);
      if (state.minPrice !== null && price < state.minPrice) return false;
      if (state.maxPrice !== null && price > state.maxPrice) return false;
    }

    if (caps.showAvailableOnly && state.available && !isProductOrderable(product)) {
      return false;
    }

    if (caps.showDiscountOnly && state.discount && !hasProductDiscount(product)) {
      return false;
    }

    if (caps.showBestsellerOnly && state.bestseller && !product.bestseller) {
      return false;
    }

    if (caps.showFreeOnly && state.free && getProductDisplayPrice(product) !== 0) {
      return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (state.sort) {
      case "price_asc":
        return getProductDisplayPrice(a) - getProductDisplayPrice(b);
      case "price_desc":
        return getProductDisplayPrice(b) - getProductDisplayPrice(a);
      case "newest": {
        const newDiff = Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
        if (newDiff !== 0) return newDiff;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      case "recommended":
      default: {
        const availDiff =
          Number(isProductOrderable(b)) - Number(isProductOrderable(a));
        if (availDiff !== 0) return availDiff;
        const featDiff = Number(b.featured) - Number(a.featured);
        if (featDiff !== 0) return featDiff;
        return a.sortOrder - b.sortOrder;
      }
    }
  });
}

export function paginateCatalogItems<T>(
  items: T[],
  page: number,
  pageSize: number,
): {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
} {
  const safeSize = Math.max(1, pageSize);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeSize));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const start = (safePage - 1) * safeSize;
  return {
    items: items.slice(start, start + safeSize),
    page: safePage,
    totalPages,
    totalItems,
  };
}
