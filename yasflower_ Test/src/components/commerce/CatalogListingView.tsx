"use client";

import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpDown,
  Check,
  ChevronDown,
  Flower2,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  Breadcrumbs,
  Button,
  Chip,
  cn,
  EmptyState,
  Input,
  Pagination,
  ProductCardSkeleton,
  RangeSlider,
  Select,
  Sheet,
  Skeleton,
  useToast,
  type BreadcrumbItem,
} from "@/components/ui";
import {
  applyCatalogFiltersAndSort,
  buildListingQueryString,
  CATALOG_SORT_OPTIONS,
  computePriceDomain,
  extractColorOptions,
  extractFlowerTypeOptions,
  extractPlushMaterialOptions,
  extractPlushSizeOptions,
  extractPrepTimeOptions,
  getFilterCapabilities,
  getFlowerTypeLabel,
  getPlushMaterialLabel,
  getPlushSizeBucketLabel,
  getPrepTimeLabel,
  matchesSearchQuery,
  paginateCatalogItems,
  parseListingParams,
  type CatalogListingKind,
  type CatalogSortKey,
  type ListingFilterState,
} from "@/features/catalog/filtering";
import {
  getActiveBouquetColorQuantities,
  getStandardCartCounts,
  useCartStore,
  type StandardStoreProduct,
} from "@/features/cart/store";
import { toPersianDigits } from "@/lib/digits";
import { formatToman } from "@/lib/format";
import { useHydrated } from "@/lib/use-hydrated";
import type {
  FlowerColorVariant,
  FlowerStemProduct,
  Occasion,
  Product,
} from "@/types";
import { FlowerCard } from "./FlowerCard";
import { ProductCard } from "./ProductCard";
import { ProductGrid } from "./ProductGrid";
import { ProductListRow } from "./ProductListRow";

export interface CatalogHelperBanner {
  tone: "leaf" | "rose";
  text: string;
  actionLabel?: string;
  actionHref?: string;
}

export interface CatalogListingViewProps {
  kind: CatalogListingKind;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  products: Product[];
  occasions: Occasion[];
  lockedOccasion?: Occasion;
  pageSize?: number;
  helperBanner?: CatalogHelperBanner;
}

interface FilterAccordionSection {
  id: string;
  label: string;
  isActive: boolean;
  content: ReactNode;
}

const TYPE_LABELS_FA: Record<string, string> = {
  all: "همه موارد",
  ready_bouquet: "دسته‌گل‌های آماده",
  flower_stem: "گل‌های شاخه‌ای",
  plush_toy: "عروسک‌ها",
  greeting_card: "کارت‌های تبریک",
};

function countActiveFilters(
  state: ListingFilterState,
  kind: CatalogListingKind,
  priceDomainMax: number,
): number {
  const caps = getFilterCapabilities(kind, state.type);
  let count = 0;
  if (caps.showOccasion && state.occasion) count += 1;
  if (caps.showColor && state.color) count += 1;
  if (caps.showFlowerType && state.flowerType) count += 1;
  if (caps.showPrepTime && state.prep) count += 1;
  if (caps.showPlushSize && state.size) count += 1;
  if (caps.showMaterial && state.material) count += 1;
  if (
    caps.showPriceRange &&
    priceDomainMax > 0 &&
    (state.minPrice !== null || state.maxPrice !== null)
  ) {
    count += 1;
  }
  if (caps.showAvailableOnly && state.available) count += 1;
  if (caps.showDiscountOnly && state.discount) count += 1;
  if (caps.showBestsellerOnly && state.bestseller) count += 1;
  if (caps.showFreeOnly && state.free) count += 1;
  return count;
}

function FilterToggleRow({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onToggle(!checked)}
      className="w-full min-h-[44px] py-1.5 flex items-center justify-between gap-3 text-[13px] font-medium text-text hover:text-rose-700 transition-colors cursor-pointer"
    >
      <span className="text-start">{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "relative w-11 h-6 rounded-pill border shrink-0 transition-colors duration-200",
          checked
            ? "bg-rose-600 border-rose-600"
            : "bg-surface-2 border-border-strong",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 w-4.5 h-4.5 rounded-pill bg-bg shadow-1 transition-[transform] duration-200",
            checked ? "left-0.5 translate-x-0" : "right-0.5 translate-x-0",
          )}
        />
      </span>
    </button>
  );
}

export function CatalogListingSkeleton() {
  return (
    <div aria-busy="true">
      <section className="bg-surface border-b border-border py-6 lg:py-10">
        <div className="container-store space-y-3">
          <Skeleton variant="text" className="w-40 h-4" />
          <Skeleton variant="text" className="w-64 h-8" />
          <Skeleton variant="text" className="w-full max-w-[460px] h-4" />
        </div>
      </section>

      <div className="container-store py-6 lg:py-10">
        <div className="lg:grid lg:grid-cols-[276px_1fr] lg:gap-7 items-start">
          <div className="hidden lg:block rounded-card border border-border bg-bg p-5 space-y-4">
            <Skeleton variant="text" className="w-28 h-5" />
            <Skeleton variant="rect" className="w-full h-10 rounded-input" />
            <Skeleton variant="rect" className="w-full h-10 rounded-input" />
            <Skeleton variant="rect" className="w-full h-10 rounded-input" />
          </div>
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <Skeleton variant="text" className="w-24 h-4" />
              <Skeleton variant="rect" className="w-44 h-12 rounded-input" />
            </div>
            <div className="md:hidden divide-y divide-border-strong">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="py-4 flex gap-3.5">
                  <Skeleton variant="rect" className="w-[104px] aspect-[4/5] rounded-input shrink-0" />
                  <div className="flex-1 space-y-2.5 py-1">
                    <Skeleton variant="text" className="w-3/4 h-4" />
                    <Skeleton variant="text" className="w-1/2 h-3" />
                    <div className="pt-6 flex items-center justify-between">
                      <Skeleton variant="text" className="w-24 h-5" />
                      <Skeleton variant="circle" className="w-11 h-11" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">
              {Array.from({ length: 6 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} className="h-full" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Canonical storefront listing workspace used across `/bouquets`, `/flowers`,
 * `/gifts`, `/cards`, `/plush`, `/occasions/[slug]`, and `/search`.
 * - Collapsible accordion filter sections (only the first opens by default).
 * - Dynamic RTL dual-thumb price RangeSlider adapting to the active scope.
 * - Inline pill switches for boolean-only filters (zero accordion wrapper).
 * - Unified mobile bar with twin pill buttons (Filter & Sort) + compact count.
 * - Borderless horizontal ProductListRow rows on mobile (<768px).
 */
export function CatalogListingView({
  kind,
  title,
  description,
  breadcrumbs,
  products,
  occasions,
  lockedOccasion,
  pageSize = 8,
  helperBanner,
}: CatalogListingViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const hydrated = useHydrated();
  const resultsRef = useRef<HTMLDivElement>(null);

  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [sortSheetOpen, setSortSheetOpen] = useState(false);
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [searchDraft, setSearchDraft] = useState<string | null>(null);
  const [openSectionOverrides, setOpenSectionOverrides] = useState<Record<string, boolean>>({});

  const cart = useCartStore((s) => s.cart);
  const activeCustomBouquetId = useCartStore((s) => s.activeCustomBouquetId);
  const storeWishlist = useCartStore((s) => s.wishlist);
  const addStandardItem = useCartStore((s) => s.addStandardItem);
  const addFlowerToActiveBouquet = useCartStore((s) => s.addFlowerToActiveBouquet);
  const updateCustomFlowerQty = useCartStore((s) => s.updateCustomFlowerQty);
  const removeCustomFlower = useCartStore((s) => s.removeCustomFlower);
  const toggleWishlistInStore = useCartStore((s) => s.toggleWishlist);

  const state = useMemo(
    () => parseListingParams(searchParams, kind),
    [searchParams, kind],
  );
  const caps = useMemo(
    () => getFilterCapabilities(kind, state.type),
    [kind, state.type],
  );
  const occasionMap = useMemo(
    () => new Map(occasions.map((o) => [o.id, o.name])),
    [occasions],
  );

  // Scoped base items for computing type-tab counts and relevant filter options
  const searchScopedProducts = useMemo(() => {
    if (kind !== "search" || !state.q) return products;
    return products.filter((p) => matchesSearchQuery(p, state.q, occasionMap));
  }, [kind, occasionMap, products, state.q]);

  const typeScopedProducts = useMemo(() => {
    if (
      (kind === "gifts" || kind === "occasion" || kind === "search") &&
      state.type !== "all"
    ) {
      return searchScopedProducts.filter((p) => p.type === state.type);
    }
    return searchScopedProducts;
  }, [kind, searchScopedProducts, state.type]);

  const colorOptions = useMemo(
    () => (caps.showColor ? extractColorOptions(typeScopedProducts) : []),
    [caps.showColor, typeScopedProducts],
  );
  const flowerTypeOptions = useMemo(
    () => (caps.showFlowerType ? extractFlowerTypeOptions(typeScopedProducts) : []),
    [caps.showFlowerType, typeScopedProducts],
  );
  const prepTimeOptions = useMemo(
    () => (caps.showPrepTime ? extractPrepTimeOptions(typeScopedProducts) : []),
    [caps.showPrepTime, typeScopedProducts],
  );
  const plushSizeOptions = useMemo(
    () => (caps.showPlushSize ? extractPlushSizeOptions(typeScopedProducts) : []),
    [caps.showPlushSize, typeScopedProducts],
  );
  const plushMaterialOptions = useMemo(
    () => (caps.showMaterial ? extractPlushMaterialOptions(typeScopedProducts) : []),
    [caps.showMaterial, typeScopedProducts],
  );
  const priceDomain = useMemo(
    () => (caps.showPriceRange ? computePriceDomain(typeScopedProducts) : { min: 0, max: 0, step: 10_000 }),
    [caps.showPriceRange, typeScopedProducts],
  );

  const filteredProducts = useMemo(
    () =>
      applyCatalogFiltersAndSort({
        products,
        state,
        kind,
        occasions,
        lockedOccasionId: lockedOccasion?.id,
      }),
    [kind, lockedOccasion?.id, occasions, products, state],
  );

  const pagination = useMemo(
    () => paginateCatalogItems(filteredProducts, state.page, pageSize),
    [filteredProducts, pageSize, state.page],
  );

  const activeFilterCount = countActiveFilters(state, kind, priceDomain.max);
  const cartCounts = hydrated ? getStandardCartCounts(cart) : {};
  const wishlist = hydrated ? storeWishlist : [];
  const inputQueryValue = searchDraft ?? state.q;
  const activeSortShortLabel =
    CATALOG_SORT_OPTIONS.find((o) => o.value === state.sort)?.shortLabel ??
    "پیشنهادی";

  const sliderMin =
    state.minPrice !== null
      ? Math.max(priceDomain.min, Math.min(priceDomain.max, state.minPrice))
      : priceDomain.min;
  const sliderMax =
    state.maxPrice !== null
      ? Math.max(sliderMin, Math.min(priceDomain.max, state.maxPrice))
      : priceDomain.max;
  const isPriceFilterActive =
    caps.showPriceRange &&
    priceDomain.max > priceDomain.min &&
    (state.minPrice !== null || state.maxPrice !== null);

  const typeTabs = useMemo(() => {
    if (kind === "gifts") {
      return [
        { id: "all", label: "همه هدایا", count: searchScopedProducts.length },
        {
          id: "plush_toy",
          label: TYPE_LABELS_FA.plush_toy ?? "عروسک‌ها",
          count: searchScopedProducts.filter((p) => p.type === "plush_toy").length,
        },
        {
          id: "greeting_card",
          label: TYPE_LABELS_FA.greeting_card ?? "کارت‌های تبریک",
          count: searchScopedProducts.filter((p) => p.type === "greeting_card").length,
        },
      ];
    }
    if (kind === "occasion" || kind === "search") {
      const list = [
        { id: "all", label: "همه موارد", count: searchScopedProducts.length },
        {
          id: "ready_bouquet",
          label: TYPE_LABELS_FA.ready_bouquet ?? "دسته‌گل‌های آماده",
          count: searchScopedProducts.filter((p) => p.type === "ready_bouquet").length,
        },
        {
          id: "flower_stem",
          label: TYPE_LABELS_FA.flower_stem ?? "گل‌های شاخه‌ای",
          count: searchScopedProducts.filter((p) => p.type === "flower_stem").length,
        },
        {
          id: "plush_toy",
          label: TYPE_LABELS_FA.plush_toy ?? "عروسک‌ها",
          count: searchScopedProducts.filter((p) => p.type === "plush_toy").length,
        },
        {
          id: "greeting_card",
          label: TYPE_LABELS_FA.greeting_card ?? "کارت‌های تبریک",
          count: searchScopedProducts.filter((p) => p.type === "greeting_card").length,
        },
      ];
      return list.filter((t) => t.id === "all" || t.count > 0);
    }
    return [];
  }, [kind, searchScopedProducts]);

  function commitState(next: ListingFilterState, scrollResults = false) {
    const qs = buildListingQueryString(next, kind);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    if (scrollResults) {
      requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function patchFilters(patch: Partial<ListingFilterState>) {
    commitState({ ...state, ...patch, page: 1 });
  }

  function handleSelectType(nextType: string) {
    setOpenSectionOverrides({});
    commitState({
      ...state,
      type: nextType,
      color: "",
      flowerType: "",
      prep: "",
      size: "",
      material: "",
      minPrice: null,
      maxPrice: null,
      free: false,
      discount: nextType === "greeting_card" ? false : state.discount,
      bestseller: nextType === "greeting_card" ? false : state.bestseller,
      page: 1,
    });
  }

  function clearAllFilters() {
    commitState({
      ...state,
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
      page: 1,
    });
  }

  function handlePriceCommit([lo, hi]: [number, number]) {
    const nextMin = lo > priceDomain.min ? lo : null;
    const nextMax = hi < priceDomain.max ? hi : null;
    patchFilters({ minPrice: nextMin, maxPrice: nextMax });
  }

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const nextQ = inputQueryValue.trim();
    setSearchDraft(null);
    commitState({ ...state, q: nextQ, page: 1 });
  }

  function resolveActiveGroupId(): string | null {
    if (
      activeCustomBouquetId &&
      cart.customBouquets.some((g) => g.id === activeCustomBouquetId)
    ) {
      return activeCustomBouquetId;
    }
    return cart.customBouquets[0]?.id ?? null;
  }

  function handleAddStandard(product: StandardStoreProduct) {
    const result = addStandardItem(product, 1);
    if (!result.added) {
      toast({
        title: result.capped
          ? "حداکثر موجودی در سبد خرید است"
          : "این محصول ناموجود است",
        description: product.name,
        tone: "warning",
      });
      return;
    }
    toast({
      title: "به سبد خرید اضافه شد",
      description: product.name,
      tone: "success",
    });
  }

  function handleToggleWishlist(productId: string) {
    const nowWishlisted = toggleWishlistInStore(productId);
    toast({
      title: nowWishlisted
        ? "به علاقه‌مندی‌ها اضافه شد"
        : "از علاقه‌مندی‌ها حذف شد",
      tone: "info",
      durationMs: 2500,
    });
  }

  function handleAddStem(flower: FlowerStemProduct, color: FlowerColorVariant) {
    const result = addFlowerToActiveBouquet(flower, color);
    if (!result.added) return;
    toast({
      title: "به دسته‌گل اختصاصی اضافه شد",
      description: `${flower.name} (${color.name})`,
      tone: "success",
    });
  }

  function handleChangeStemQty(
    flower: FlowerStemProduct,
    color: FlowerColorVariant,
    nextQty: number,
  ) {
    const groupId = resolveActiveGroupId();
    if (!groupId) {
      addFlowerToActiveBouquet(flower, color, nextQty);
      return;
    }
    updateCustomFlowerQty(groupId, flower.id, color.id, nextQty);
  }

  function handleRemoveStem(flower: FlowerStemProduct, color: FlowerColorVariant) {
    const groupId = resolveActiveGroupId();
    if (!groupId) return;
    removeCustomFlower(groupId, flower.id, color.id);
    toast({
      title: "از دسته‌گل حذف شد",
      description: `${flower.name} (${color.name})`,
      tone: "info",
      durationMs: 2500,
    });
  }

  // Contextual helper banner (shows Q8 notice dynamically on gifts when card tab selected)
  const effectiveHelperBanner: CatalogHelperBanner | undefined =
    helperBanner ??
    (kind === "gifts" && state.type === "greeting_card"
      ? {
          tone: "rose",
          text: "کارت‌های تبریک با متن آماده هستند و به‌تنهایی قابل سفارش نیستند؛ لطفاً آن‌ها را همراه با دسته‌گل، گل شاخه‌ای یا عروسک سفارش دهید.",
          actionLabel: "مشاهده دسته‌گل‌های آماده",
          actionHref: "/bouquets",
        }
      : undefined);

  // Build active removable chips list
  const activeChips: Array<{ id: string; label: string; onRemove: () => void }> = [];
  if (caps.showOccasion && state.occasion) {
    const occName =
      occasions.find((o) => o.slug === state.occasion || o.id === state.occasion)
        ?.name ?? state.occasion;
    activeChips.push({
      id: "occasion",
      label: `مناسبت: ${occName}`,
      onRemove: () => patchFilters({ occasion: "" }),
    });
  }
  if (caps.showColor && state.color) {
    activeChips.push({
      id: "color",
      label: `رنگ: ${state.color}`,
      onRemove: () => patchFilters({ color: "" }),
    });
  }
  if (caps.showFlowerType && state.flowerType) {
    activeChips.push({
      id: "flowerType",
      label: `گل: ${getFlowerTypeLabel(state.flowerType)}`,
      onRemove: () => patchFilters({ flowerType: "" }),
    });
  }
  if (caps.showPrepTime && state.prep) {
    activeChips.push({
      id: "prep",
      label: getPrepTimeLabel(state.prep),
      onRemove: () => patchFilters({ prep: "" }),
    });
  }
  if (caps.showPlushSize && state.size) {
    activeChips.push({
      id: "size",
      label: `اندازه: ${getPlushSizeBucketLabel(state.size)}`,
      onRemove: () => patchFilters({ size: "" }),
    });
  }
  if (caps.showMaterial && state.material) {
    activeChips.push({
      id: "material",
      label: `جنس: ${getPlushMaterialLabel(state.material)}`,
      onRemove: () => patchFilters({ material: "" }),
    });
  }
  if (isPriceFilterActive) {
    activeChips.push({
      id: "price",
      label: `${formatToman(sliderMin)} تا ${formatToman(sliderMax)}`,
      onRemove: () => patchFilters({ minPrice: null, maxPrice: null }),
    });
  }
  if (caps.showAvailableOnly && state.available) {
    activeChips.push({
      id: "available",
      label: "فقط موجود",
      onRemove: () => patchFilters({ available: false }),
    });
  }
  if (caps.showDiscountOnly && state.discount) {
    activeChips.push({
      id: "discount",
      label: "فقط تخفیف‌دار",
      onRemove: () => patchFilters({ discount: false }),
    });
  }
  if (caps.showBestsellerOnly && state.bestseller) {
    activeChips.push({
      id: "bestseller",
      label: "پرفروش‌ترین‌ها",
      onRemove: () => patchFilters({ bestseller: false }),
    });
  }
  if (caps.showFreeOnly && state.free) {
    activeChips.push({
      id: "free",
      label: "فقط رایگان",
      onRemove: () => patchFilters({ free: false }),
    });
  }

  // Ordered collapsible filter accordion sections — strictly ONLY the first starts open (plus active ones)
  const filterSections: FilterAccordionSection[] = [];

  if (caps.showOccasion) {
    filterSections.push({
      id: "occasion",
      label: "مناسبت",
      isActive: Boolean(state.occasion),
      content: (
        <div className="flex flex-wrap gap-2">
          {occasions.map((occ) => {
            const selected =
              state.occasion === occ.slug || state.occasion === occ.id;
            return (
              <Chip
                key={occ.id}
                size="sm"
                selected={selected}
                onClick={() =>
                  patchFilters({ occasion: selected ? "" : occ.slug })
                }
              >
                {occ.name}
              </Chip>
            );
          })}
        </div>
      ),
    });
  }

  if (caps.showColor && colorOptions.length > 0) {
    filterSections.push({
      id: "color",
      label: "رنگ گل",
      isActive: Boolean(state.color),
      content: (
        <div className="grid grid-cols-2 gap-2">
          {colorOptions.map((col) => {
            const selected = state.color === col.name;
            return (
              <button
                key={col.name}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  patchFilters({ color: selected ? "" : col.name })
                }
                className={cn(
                  "min-h-[44px] px-2.5 rounded-input border flex items-center gap-2 text-[13px] transition-colors duration-150 cursor-pointer",
                  selected
                    ? "border-rose-600 bg-rose-50 text-rose-700 font-bold"
                    : "border-border bg-bg text-text hover:border-border-strong hover:bg-surface",
                )}
              >
                <span
                  className="w-4 h-4 rounded-pill border border-border-strong shrink-0 inline-flex items-center justify-center"
                  style={{ backgroundColor: col.hex }}
                  aria-hidden="true"
                >
                  {selected ? (
                    <Check
                      className="w-2.5 h-2.5 text-text bg-bg rounded-pill"
                      strokeWidth={3}
                    />
                  ) : null}
                </span>
                <span className="truncate flex-1 text-start">{col.name}</span>
              </button>
            );
          })}
        </div>
      ),
    });
  }

  if (caps.showFlowerType && flowerTypeOptions.length > 0) {
    filterSections.push({
      id: "flowerType",
      label: "نوع گل داخل دسته‌گل",
      isActive: Boolean(state.flowerType),
      content: (
        <div className="flex flex-wrap gap-2">
          {flowerTypeOptions.map((opt) => {
            const selected = state.flowerType === opt.id;
            return (
              <Chip
                key={opt.id}
                size="sm"
                selected={selected}
                onClick={() =>
                  patchFilters({ flowerType: selected ? "" : opt.id })
                }
              >
                {opt.labelFa}
              </Chip>
            );
          })}
        </div>
      ),
    });
  }

  if (caps.showPrepTime && prepTimeOptions.length > 0) {
    filterSections.push({
      id: "prep",
      label: "زمان آماده‌سازی",
      isActive: Boolean(state.prep),
      content: (
        <div className="space-y-1.5">
          {prepTimeOptions.map((opt) => {
            const selected = state.prep === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  patchFilters({ prep: selected ? "" : opt.id })
                }
                className={cn(
                  "w-full min-h-[44px] px-3 rounded-input border flex items-center justify-between gap-2 text-[13px] transition-colors duration-150 cursor-pointer",
                  selected
                    ? "border-rose-600 bg-rose-50 text-rose-700 font-bold"
                    : "border-border bg-bg text-text hover:border-border-strong hover:bg-surface",
                )}
              >
                <span className="text-start">{opt.labelFa}</span>
                {selected ? (
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      ),
    });
  }

  if (caps.showPlushSize && plushSizeOptions.length > 0) {
    filterSections.push({
      id: "size",
      label: "اندازه عروسک",
      isActive: Boolean(state.size),
      content: (
        <div className="space-y-1.5">
          {plushSizeOptions.map((opt) => {
            const selected = state.size === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  patchFilters({ size: selected ? "" : opt.id })
                }
                className={cn(
                  "w-full min-h-[44px] px-3 rounded-input border flex items-center justify-between gap-2 text-[13px] transition-colors duration-150 cursor-pointer",
                  selected
                    ? "border-rose-600 bg-rose-50 text-rose-700 font-bold"
                    : "border-border bg-bg text-text hover:border-border-strong hover:bg-surface",
                )}
              >
                <span className="text-start">{opt.labelFa}</span>
                {selected ? (
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      ),
    });
  }

  if (caps.showMaterial && plushMaterialOptions.length > 0) {
    filterSections.push({
      id: "material",
      label: "جنس پارچه",
      isActive: Boolean(state.material),
      content: (
        <div className="flex flex-wrap gap-2">
          {plushMaterialOptions.map((opt) => {
            const selected = state.material === opt.id;
            return (
              <Chip
                key={opt.id}
                size="sm"
                selected={selected}
                onClick={() =>
                  patchFilters({ material: selected ? "" : opt.id })
                }
              >
                {opt.labelFa}
              </Chip>
            );
          })}
        </div>
      ),
    });
  }

  if (caps.showPriceRange && priceDomain.max > priceDomain.min) {
    filterSections.push({
      id: "price",
      label: "بازه قیمت",
      isActive: isPriceFilterActive,
      content: (
        <RangeSlider
          min={priceDomain.min}
          max={priceDomain.max}
          step={priceDomain.step}
          value={[sliderMin, sliderMax]}
          onCommit={handlePriceCommit}
          ariaLabel="بازه قیمت"
        />
      ),
    });
  }

  function renderFilterControls() {
    return (
      <div>
        {/* Collapsible multi-option filter accordions — only first opens by default */}
        <div className="divide-y divide-border">
          {filterSections.map((section, idx) => {
            const isOpen =
              openSectionOverrides[section.id] ?? (idx === 0 || section.isActive);
            return (
              <details
                key={section.id}
                className="store-accordion"
                open={isOpen}
                onToggle={(e) => {
                  const nextOpen = e.currentTarget.open;
                  setOpenSectionOverrides((prev) =>
                    prev[section.id] === nextOpen
                      ? prev
                      : { ...prev, [section.id]: nextOpen },
                  );
                }}
              >
                <summary className="min-h-[48px] py-2 flex items-center justify-between gap-2 cursor-pointer select-none text-[14px] font-bold text-text hover:text-rose-700 transition-colors">
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <span className="truncate">{section.label}</span>
                    {section.isActive ? (
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-pill bg-rose-600 shrink-0"
                      />
                    ) : null}
                  </span>
                  <ChevronDown
                    className="store-accordion-chevron w-4 h-4 text-text-3 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </summary>
                <div className="pb-4 pt-1">{section.content}</div>
              </details>
            );
          })}
        </div>

        {/* Inline boolean-only switches — NO accordion wrapper */}
        <div className="pt-3 mt-1 border-t border-border space-y-0.5">
          {caps.showAvailableOnly ? (
            <FilterToggleRow
              label="فقط کالاهای موجود"
              checked={state.available}
              onToggle={(next) => patchFilters({ available: next })}
            />
          ) : null}
          {caps.showDiscountOnly ? (
            <FilterToggleRow
              label="فقط کالاهای تخفیف‌دار"
              checked={state.discount}
              onToggle={(next) => patchFilters({ discount: next })}
            />
          ) : null}
          {caps.showBestsellerOnly ? (
            <FilterToggleRow
              label="پرفروش‌ترین‌ها"
              checked={state.bestseller}
              onToggle={(next) => patchFilters({ bestseller: next })}
            />
          ) : null}
          {caps.showFreeOnly ? (
            <FilterToggleRow
              label="فقط کارت‌های رایگان"
              checked={state.free}
              onToggle={(next) => patchFilters({ free: next })}
            />
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg">
      {/* Listing Header Band */}
      <section className="bg-surface border-b border-border py-6 lg:py-10">
        <div className="container-store space-y-5">
          <Breadcrumbs items={breadcrumbs} />

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:gap-7">
            {lockedOccasion ? (
              <div className="arch-frame relative w-20 h-24 sm:w-24 sm:h-32 bg-rose-50 border border-border shrink-0 overflow-hidden flex items-center justify-center">
                {lockedOccasion.imageUrl ? (
                  <Image
                    src={lockedOccasion.imageUrl}
                    alt={lockedOccasion.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                ) : (
                  <Flower2 className="w-8 h-8 text-rose-300" strokeWidth={1.5} aria-hidden="true" />
                )}
              </div>
            ) : null}

            <div className="min-w-0 space-y-2 flex-1">
              <h1 className="type-h1 text-text">{title}</h1>
              <p className="type-small lg:type-body text-text-2 max-w-[60ch]">
                {description}
              </p>
            </div>
          </div>

          {kind === "search" ? (
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="flex items-center gap-2.5 max-w-[560px]"
            >
              <Input
                type="search"
                value={inputQueryValue}
                onChange={(e) => setSearchDraft(e.target.value)}
                placeholder="نام دسته‌گل، گل شاخه‌ای، رنگ یا مناسبت..."
                aria-label="جستجو در فروشگاه"
                startIcon={<Search strokeWidth={1.75} />}
                endIcon={
                  inputQueryValue ? (
                    <button
                      type="button"
                      aria-label="پاک کردن عبارت جستجو"
                      onClick={() => {
                        setSearchDraft(null);
                        commitState({ ...state, q: "", page: 1 });
                      }}
                      className="pointer-events-auto w-8 h-8 rounded-pill inline-flex items-center justify-center text-text-3 hover:text-text hover:bg-surface-2 cursor-pointer"
                    >
                      <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  ) : undefined
                }
              />
              <Button type="submit" variant="primary" size="lg" className="shrink-0">
                جستجو
              </Button>
            </form>
          ) : null}

          {/* Type switcher tabs on combined/search/occasion listings */}
          {typeTabs.length > 1 ? (
            <div
              role="group"
              aria-label="فیلتر بر اساس نوع محصول"
              className="bleed-scroll-x flex items-center gap-2 overflow-x-auto py-0.5 lg:flex-wrap lg:overflow-visible"
            >
              {typeTabs.map((tab) => (
                <Chip
                  key={tab.id}
                  selected={state.type === tab.id}
                  onClick={() => handleSelectType(tab.id)}
                  className="shrink-0"
                >
                  {tab.label} ({toPersianDigits(tab.count)})
                </Chip>
              ))}
            </div>
          ) : null}

          {effectiveHelperBanner ? (
            <div
              className={cn(
                "rounded-card border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3",
                effectiveHelperBanner.tone === "leaf"
                  ? "bg-leaf-50 border-leaf-300 text-text"
                  : "bg-rose-50 border-rose-200 text-text",
              )}
            >
              <p className="type-small text-text-2 leading-relaxed">
                {effectiveHelperBanner.text}
              </p>
              {effectiveHelperBanner.actionLabel && effectiveHelperBanner.actionHref ? (
                <Link href={effectiveHelperBanner.actionHref} className="shrink-0">
                  <Button
                    variant={effectiveHelperBanner.tone === "leaf" ? "secondary" : "soft"}
                    size="sm"
                    endIcon={<ArrowLeft strokeWidth={1.75} />}
                    directionalIcon
                  >
                    {effectiveHelperBanner.actionLabel}
                  </Button>
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {/* Unified single-row sticky mobile bar: twin Filter & Sort pills + quiet count */}
      <div className="lg:hidden sticky top-16 z-20 bg-bg border-b border-border py-2.5">
        <div className="container-store flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setFilterSheetOpen(true)}
              className={cn(
                "min-h-[44px] px-3.5 rounded-pill border inline-flex items-center gap-1.5 text-[13px] font-bold shrink-0 cursor-pointer transition-colors whitespace-nowrap",
                activeFilterCount > 0
                  ? "bg-rose-50 border-rose-600 text-rose-700"
                  : "bg-bg border-border-strong text-text hover:bg-surface",
              )}
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>فیلترها</span>
              {activeFilterCount > 0 ? (
                <span className="min-w-[20px] h-5 px-1.5 rounded-pill bg-rose-600 text-bg text-[12px] price-nums inline-flex items-center justify-center leading-none">
                  {toPersianDigits(activeFilterCount)}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setSortSheetOpen(true)}
              className={cn(
                "min-h-[44px] px-3.5 rounded-pill border inline-flex items-center gap-1.5 text-[13px] font-bold shrink-0 cursor-pointer transition-colors whitespace-nowrap",
                state.sort !== "recommended"
                  ? "bg-rose-50 border-rose-600 text-rose-700"
                  : "bg-bg border-border-strong text-text hover:bg-surface",
              )}
            >
              <ArrowUpDown className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{activeSortShortLabel}</span>
            </button>
          </div>

          <span className="text-[12px] text-text-2 whitespace-nowrap shrink-0">
            <span className="font-bold text-text price-nums">
              {toPersianDigits(pagination.totalItems)}
            </span>{" "}
            کالا
          </span>
        </div>
      </div>

      {/* Main two-column catalog workspace */}
      <div
        ref={resultsRef}
        className="container-store py-4 lg:py-10 scroll-mt-28"
      >
        <div className="lg:grid lg:grid-cols-[276px_1fr] lg:gap-7 items-start">
          {/* Desktop sticky sidebar filters */}
          <aside
            aria-label="فیلترهای محصولات"
            className="hidden lg:block rounded-card bg-bg border border-border p-5 space-y-2 sticky top-[88px]"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
              <span className="type-small font-bold text-text inline-flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-rose-600" strokeWidth={1.75} aria-hidden="true" />
                <span>فیلترها</span>
              </span>
              {activeFilterCount > 0 ? (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-[12px] font-bold text-rose-700 hover:underline cursor-pointer"
                >
                  پاک کردن ({toPersianDigits(activeFilterCount)})
                </button>
              ) : null}
            </div>

            {renderFilterControls()}
          </aside>

          {/* Results column */}
          <div className="min-w-0 space-y-4 lg:space-y-5">
            {/* Desktop result count & sort toolbar */}
            <div className="hidden lg:flex items-center justify-between gap-3">
              <p className="type-small text-text-2">
                <span className="font-bold text-text price-nums">
                  {toPersianDigits(pagination.totalItems)}
                </span>{" "}
                محصول یافت شد
                {kind === "search" && state.q ? (
                  <>
                    {" "}
                    برای «<span className="font-bold text-text">{state.q}</span>»
                  </>
                ) : null}
              </p>

              <div className="w-[220px]">
                <Select
                  aria-label="مرتب‌سازی محصولات"
                  options={CATALOG_SORT_OPTIONS}
                  value={state.sort}
                  onValueChange={(next) =>
                    patchFilters({ sort: next as CatalogSortKey })
                  }
                />
              </div>
            </div>

            {/* Active search label on mobile when searching */}
            {kind === "search" && state.q ? (
              <p className="lg:hidden type-small text-text-2 pt-1">
                نتایج برای «<span className="font-bold text-text">{state.q}</span>»
              </p>
            ) : null}

            {/* Active removable filter chips */}
            {activeChips.length > 0 ? (
              <div className="bleed-scroll-x flex items-center gap-2 overflow-x-auto py-0.5 lg:flex-wrap lg:overflow-visible">
                {activeChips.map((chip) => (
                  <Chip
                    key={chip.id}
                    size="sm"
                    selected
                    removable
                    onClick={chip.onRemove}
                    className="shrink-0"
                  >
                    {chip.label}
                  </Chip>
                ))}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="min-h-[36px] px-2 text-[12px] font-bold text-text-2 hover:text-rose-700 whitespace-nowrap cursor-pointer shrink-0"
                >
                  پاک کردن همه
                </button>
              </div>
            ) : null}

            {/* Empty state shared across mobile & desktop */}
            {pagination.items.length === 0 ? (
              <EmptyState
                icon={<Flower2 strokeWidth={1.75} />}
                title="محصولی با این فیلترها پیدا نشد"
                description="فیلترهای انتخاب‌شده را تغییر دهید یا همه محصولات این بخش را مشاهده کنید."
                action={
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    {activeFilterCount > 0 || (kind === "search" && state.q) ? (
                      <Button
                        variant="primary"
                        onClick={() => {
                          setSearchDraft(null);
                          commitState({
                            ...state,
                            q: kind === "search" ? "" : state.q,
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
                            page: 1,
                          });
                        }}
                      >
                        پاک کردن فیلترها
                      </Button>
                    ) : null}
                    <Link href="/bouquets">
                      <Button variant="outline">دسته‌گل‌های آماده</Button>
                    </Link>
                  </div>
                }
              />
            ) : (
              <>
                {/* Mobile (<768px): dedicated borderless horizontal rows separated by hairlines */}
                <div className="md:hidden divide-y divide-border-strong -mx-4 px-4">
                  {pagination.items.map((product) => {
                    if (product.type === "flower_stem") {
                      const defaultColor =
                        product.colors.find((c) => c.active && c.stock > 0)?.id ??
                        product.colors.find((c) => c.active)?.id ??
                        product.colors[0]?.id ??
                        "";
                      const activeColor = selectedColors[product.id] ?? defaultColor;
                      const colorQuantities = hydrated
                        ? getActiveBouquetColorQuantities(
                            cart,
                            activeCustomBouquetId,
                            product.id,
                          )
                        : {};

                      return (
                        <ProductListRow
                          key={product.id}
                          product={product}
                          href={`/product/${product.slug}`}
                          selectedColorId={activeColor}
                          colorQuantities={colorQuantities}
                          onAddStem={handleAddStem}
                        />
                      );
                    }

                    return (
                      <ProductListRow
                        key={product.id}
                        product={product}
                        href={`/product/${product.slug}`}
                        occasionName={
                          product.type === "greeting_card"
                            ? occasionMap.get(product.primaryOccasionId)
                            : undefined
                        }
                        inCartQuantity={cartCounts[product.id] ?? 0}
                        onAddStandard={handleAddStandard}
                      />
                    );
                  })}
                </div>

                {/* Tablet & Desktop (>=768px): structured multi-column card grid */}
                <div className="hidden md:block">
                  <ProductGrid columns="sidebar" mobileMode="stack">
                    {pagination.items.map((product) => {
                      if (product.type === "flower_stem") {
                        const defaultColor =
                          product.colors.find((c) => c.active && c.stock > 0)?.id ??
                          product.colors.find((c) => c.active)?.id ??
                          product.colors[0]?.id ??
                          "";
                        const activeColor = selectedColors[product.id] ?? defaultColor;
                        const colorQuantities = hydrated
                          ? getActiveBouquetColorQuantities(
                              cart,
                              activeCustomBouquetId,
                              product.id,
                            )
                          : {};

                        return (
                          <FlowerCard
                            key={product.id}
                            layout="grid"
                            flower={product}
                            href={`/product/${product.slug}`}
                            selectedColorId={activeColor}
                            colorQuantities={colorQuantities}
                            wishlisted={wishlist.includes(product.id)}
                            onSelectColor={(fid, cid) =>
                              setSelectedColors((prev) => ({ ...prev, [fid]: cid }))
                            }
                            onAddStem={handleAddStem}
                            onChangeQuantity={handleChangeStemQty}
                            onRemoveStem={handleRemoveStem}
                            onToggleWishlist={handleToggleWishlist}
                          />
                        );
                      }

                      return (
                        <ProductCard
                          key={product.id}
                          layout="grid"
                          product={product}
                          href={`/product/${product.slug}`}
                          occasionName={
                            product.type === "greeting_card"
                              ? occasionMap.get(product.primaryOccasionId)
                              : undefined
                          }
                          inCartQuantity={cartCounts[product.id] ?? 0}
                          wishlisted={wishlist.includes(product.id)}
                          onAddToCart={handleAddStandard}
                          onToggleWishlist={handleToggleWishlist}
                        />
                      );
                    })}
                  </ProductGrid>
                </div>
              </>
            )}

            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={(nextPage) =>
                commitState({ ...state, page: nextPage }, true)
              }
            />
          </div>
        </div>
      </div>

      {/* Mobile bottom sheet: Filters */}
      <Sheet
        open={filterSheetOpen}
        onClose={() => setFilterSheetOpen(false)}
        side="bottom"
        title="فیلترهای محصولات"
        footer={
          <div className="flex items-center gap-2.5">
            {activeFilterCount > 0 ? (
              <Button variant="outline" onClick={clearAllFilters}>
                پاک کردن
              </Button>
            ) : null}
            <Button
              variant="primary"
              fullWidth
              onClick={() => setFilterSheetOpen(false)}
            >
              مشاهده {toPersianDigits(pagination.totalItems)} محصول
            </Button>
          </div>
        }
      >
        <div className="pb-2">{renderFilterControls()}</div>
      </Sheet>

      {/* Mobile bottom sheet: Sort */}
      <Sheet
        open={sortSheetOpen}
        onClose={() => setSortSheetOpen(false)}
        side="bottom"
        title="مرتب‌سازی بر اساس"
      >
        <div className="space-y-1.5 pb-2" role="radiogroup" aria-label="مرتب‌سازی بر اساس">
          {CATALOG_SORT_OPTIONS.map((opt) => {
            const selected = state.sort === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  patchFilters({ sort: opt.value });
                  setSortSheetOpen(false);
                }}
                className={cn(
                  "w-full min-h-[48px] px-4 rounded-input border flex items-center justify-between gap-3 text-[14px] transition-colors cursor-pointer",
                  selected
                    ? "border-rose-600 bg-rose-50 text-rose-700 font-bold"
                    : "border-transparent bg-bg text-text font-medium hover:bg-surface",
                )}
              >
                <span>{opt.label}</span>
                {selected ? (
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      </Sheet>
    </div>
  );
}
