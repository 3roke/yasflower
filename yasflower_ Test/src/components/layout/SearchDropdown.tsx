"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Flower2, Plus, Search, X } from "lucide-react";
import { PriceBlock, ProductCard } from "@/components/commerce";
import {
  Button,
  Chip,
  cn,
  EmptyState,
  Input,
  useToast,
} from "@/components/ui";
import {
  getStandardCartCounts,
  useCartStore,
  type StandardStoreProduct,
} from "@/features/cart/store";
import { getEffectiveFlowerStemPrice, isColorAvailable } from "@/lib/availability";
import { normalizePersianText, toPersianDigits } from "@/lib/digits";
import { useHydrated } from "@/lib/use-hydrated";
import type { FlowerStemProduct, Occasion, Product } from "@/types";

export interface HeaderSearchProps {
  products: Product[];
  occasions: Occasion[];
}

function getSearchableText(
  product: Product,
  occasionMap: Map<string, string>,
): string {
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
  return normalizePersianText(parts.join(" "));
}

function FlowerSearchResultRow({
  flower,
  onNavigate,
  onAddFirstColor,
}: {
  flower: FlowerStemProduct;
  onNavigate: () => void;
  onAddFirstColor: (flower: FlowerStemProduct) => void;
}) {
  const activeColors = flower.colors.filter((c) => c.active);
  const firstAvailable = activeColors.find(isColorAvailable);
  const primaryImage =
    flower.images.find((i) => i.isPrimary && i.url) ??
    flower.images.find((i) => i.url) ??
    null;
  const imgUrl = firstAvailable?.imageUrl ?? primaryImage?.url ?? null;
  const unitPrice = getEffectiveFlowerStemPrice(flower, firstAvailable);
  const orderable = Boolean(firstAvailable);

  return (
    <article className="compact-card-shell group w-full flex items-center gap-3 rounded-card border bg-bg p-2.5">
      <Link
        href={`/product/${flower.slug}`}
        onClick={onNavigate}
        className={cn(
          "relative w-16 aspect-[4/5] rounded-xs bg-surface overflow-hidden shrink-0 flex items-center justify-center",
          !orderable && "opacity-60",
        )}
      >
        {imgUrl ? (
          <Image
            src={imgUrl}
            alt={flower.name}
            fill
            sizes="64px"
            className="compact-card-thumb object-cover"
          />
        ) : (
          <Flower2 className="w-8 h-8 text-leaf-300" strokeWidth={1.5} aria-hidden="true" />
        )}
      </Link>

      <div className="min-w-0 flex-1 space-y-1">
        <h3 className="text-[13px] font-bold text-text line-clamp-2 leading-snug">
          <Link
            href={`/product/${flower.slug}`}
            onClick={onNavigate}
            className="hover:text-rose-700 transition-colors"
          >
            {flower.name}
          </Link>
        </h3>
        <div className="flex items-center gap-1.5 text-[12px] text-text-3">
          <span className="inline-flex items-center -space-x-1 space-x-reverse">
            {activeColors.slice(0, 4).map((c) => (
              <span
                key={c.id}
                className="w-3 h-3 rounded-pill border border-bg"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </span>
          <span className="truncate">
            گل شاخه‌ای · {toPersianDigits(activeColors.length)} رنگ
          </span>
        </div>
        <PriceBlock
          price={unitPrice}
          compareAtPrice={flower.compareAtPricePerStem}
          perStem
          size="sm"
        />
      </div>

      <button
        type="button"
        disabled={!orderable}
        aria-label={
          orderable
            ? `افزودن ${flower.name} به دسته‌گل اختصاصی`
            : "ناموجود"
        }
        onClick={() => onAddFirstColor(flower)}
        className={cn(
          "w-11 h-11 rounded-pill inline-flex items-center justify-center shrink-0 transition-[background-color,color,transform] duration-200",
          orderable
            ? "bg-leaf-100 text-leaf-700 hover:bg-leaf-700 hover:text-bg active:scale-95 cursor-pointer"
            : "bg-surface-2 text-text-3 cursor-not-allowed",
        )}
      >
        <Plus className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
      </button>
    </article>
  );
}

interface SearchResultsBodyProps {
  query: string;
  selectedOccasionId: string | null;
  onSelectOccasion: (id: string | null) => void;
  onClearAll: () => void;
  onClose: () => void;
  products: Product[];
  occasions: Occasion[];
  searchUrl: string;
  mobileBleedChips?: boolean;
  maxFeatured?: number;
  maxFiltered?: number;
}

function SearchResultsBody({
  query,
  selectedOccasionId,
  onSelectOccasion,
  onClearAll,
  onClose,
  products,
  occasions,
  searchUrl,
  mobileBleedChips = false,
  maxFeatured = 4,
  maxFiltered = 6,
}: SearchResultsBodyProps) {
  const { toast } = useToast();
  const hydrated = useHydrated();
  const cart = useCartStore((s) => s.cart);
  const addStandardItem = useCartStore((s) => s.addStandardItem);
  const addFlowerToActiveBouquet = useCartStore((s) => s.addFlowerToActiveBouquet);

  const occasionMap = useMemo(
    () => new Map(occasions.map((o) => [o.id, o.name])),
    [occasions],
  );

  const indexedProducts = useMemo(
    () =>
      products.map((product) => ({
        product,
        haystack: getSearchableText(product, occasionMap),
      })),
    [products, occasionMap],
  );

  const normalizedQuery = normalizePersianText(query);
  const isFiltering = Boolean(normalizedQuery || selectedOccasionId);

  const matches = useMemo(() => {
    if (!isFiltering) {
      return products.filter((p) => p.featured).slice(0, maxFeatured);
    }
    return indexedProducts
      .filter(({ product, haystack }) => {
        if (
          selectedOccasionId &&
          !product.occasionIds.includes(selectedOccasionId)
        ) {
          return false;
        }
        if (normalizedQuery && !haystack.includes(normalizedQuery)) {
          return false;
        }
        return true;
      })
      .map((entry) => entry.product);
  }, [
    indexedProducts,
    isFiltering,
    maxFeatured,
    normalizedQuery,
    products,
    selectedOccasionId,
  ]);

  const visibleMatches = isFiltering ? matches.slice(0, maxFiltered) : matches;
  const cartCounts = hydrated ? getStandardCartCounts(cart) : {};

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

  function handleAddFlower(flower: FlowerStemProduct) {
    const firstAvailable = flower.colors.find(
      (c) => c.active && isColorAvailable(c),
    );
    if (!firstAvailable) {
      toast({
        title: "این گل در حال حاضر ناموجود است",
        description: flower.name,
        tone: "warning",
      });
      return;
    }
    const result = addFlowerToActiveBouquet(flower, firstAvailable);
    if (result.added) {
      toast({
        title: "به دسته‌گل اختصاصی اضافه شد",
        description: `${flower.name} (${firstAvailable.name})`,
        tone: "success",
      });
    }
  }

  return (
    <div className="space-y-3.5">
      {/* Quick occasion chips */}
      <div
        role="group"
        aria-label="مناسبت‌های پرتکرار"
        className={cn(
          "flex items-center gap-2 overflow-x-auto py-1",
          mobileBleedChips
            ? "bleed-scroll-x"
            : "flex-wrap overflow-visible",
        )}
      >
        {occasions.slice(0, 6).map((occ) => (
          <Chip
            key={occ.id}
            size="sm"
            selected={selectedOccasionId === occ.id}
            onClick={() =>
              onSelectOccasion(selectedOccasionId === occ.id ? null : occ.id)
            }
            className="shrink-0"
          >
            {occ.name}
          </Chip>
        ))}
      </div>

      {/* Match count header */}
      <div className="flex items-center justify-between gap-2">
        <p className="type-caption text-text-2">
          {isFiltering
            ? `${toPersianDigits(matches.length)} نتیجه یافت شد`
            : "پیشنهادهای منتخب فروشگاه"}
        </p>
        {isFiltering ? (
          <button
            type="button"
            onClick={onClearAll}
            className="type-caption text-rose-700 font-bold hover:underline cursor-pointer"
          >
            پاک کردن فیلترها
          </button>
        ) : null}
      </div>

      {/* Results grid */}
      {visibleMatches.length === 0 ? (
        <EmptyState
          icon={<Search strokeWidth={1.75} />}
          title="نتیجه‌ای پیدا نشد"
          description="عبارت دیگری را امتحان کنید یا مناسبت انتخاب‌شده را بردارید."
          action={
            <Button variant="outline" size="sm" onClick={onClearAll}>
              پاک کردن جستجو
            </Button>
          }
          className="py-5"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visibleMatches.map((product) =>
            product.type === "flower_stem" ? (
              <FlowerSearchResultRow
                key={product.id}
                flower={product}
                onNavigate={onClose}
                onAddFirstColor={handleAddFlower}
              />
            ) : (
              <div
                key={product.id}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) {
                    onClose();
                  }
                }}
              >
                <ProductCard
                  product={product}
                  layout="compact"
                  href={`/product/${product.slug}`}
                  occasionName={
                    product.type === "greeting_card"
                      ? occasionMap.get(product.primaryOccasionId)
                      : undefined
                  }
                  inCartQuantity={cartCounts[product.id] ?? 0}
                  onAddToCart={handleAddStandard}
                />
              </div>
            ),
          )}
        </div>
      )}

      {isFiltering && matches.length > 0 ? (
        <div className="pt-1 flex justify-center">
          <Link href={searchUrl} onClick={onClose}>
            <Button
              variant="soft"
              size="sm"
              endIcon={<ArrowLeft strokeWidth={1.75} />}
              directionalIcon
            >
              مشاهده همه نتایج ({toPersianDigits(matches.length)})
            </Button>
          </Link>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Inline desktop search bar inside the forest-green header with an anchored
 * downward dropdown panel (zero modal popup).
 */
export function DesktopHeaderSearch({ products, occasions }: HeaderSearchProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchOpen = useCartStore((s) => s.searchOpen);
  const setSearchOpen = useCartStore((s) => s.setSearchOpen);

  const [query, setQuery] = useState("");
  const [selectedOccasionId, setSelectedOccasionId] = useState<string | null>(null);

  // Sync focus when opened via Ctrl+K on desktop
  useEffect(() => {
    if (!searchOpen) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [searchOpen]);

  // Close on outside click or Escape — desktop ONLY so hidden desktop header
  // never intercepts taps on the mobile search close button!
  useEffect(() => {
    if (!searchOpen) return;

    function handlePointerDown(e: PointerEvent) {
      if (!window.matchMedia("(min-width: 1024px)").matches) return;
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (!window.matchMedia("(min-width: 1024px)").matches) return;
      if (e.key === "Escape") {
        setSearchOpen(false);
        inputRef.current?.blur();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchOpen, setSearchOpen]);

  function buildSearchUrl(): string {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedOccasionId) params.set("occasion", selectedOccasionId);
    const qs = params.toString();
    return qs ? `/search?${qs}` : "/search";
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSearchOpen(false);
    inputRef.current?.blur();
    router.push(buildSearchUrl());
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-[460px]">
      <form
        onSubmit={handleSubmit}
        role="search"
        className={cn(
          "h-11 w-full rounded-pill text-text border transition-[border-color,box-shadow,background-color] duration-150 px-3.5 flex items-center gap-2.5",
          searchOpen
            ? "bg-bg border-rose-600 ring-[3px] ring-rose-100"
            : "bg-surface border-border hover:border-border-strong",
        )}
      >
        <Search
          className="w-4 h-4 text-text-3 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          aria-label="جستجو در فروشگاه"
          aria-expanded={searchOpen}
          placeholder="جستجوی دسته‌گل، گل شاخه‌ای، رنگ یا مناسبت..."
          onFocus={() => setSearchOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!searchOpen) setSearchOpen(true);
          }}
          className="w-full min-w-0 bg-transparent text-[14px] text-text placeholder:text-text-3 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            aria-label="پاک کردن عبارت جستجو"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="w-7 h-7 rounded-pill inline-flex items-center justify-center text-text-3 hover:text-text hover:bg-surface-2 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        ) : !searchOpen ? (
          <kbd
            dir="ltr"
            className="font-latin text-[12px] text-text-3 bg-surface border border-border rounded-xs px-1.5 py-0.5 leading-none shrink-0"
          >
            Ctrl K
          </kbd>
        ) : null}
      </form>

      {searchOpen ? (
        <div
          role="region"
          aria-label="نتایج سریع جستجو"
          className="popover-enter-anim absolute top-full left-1/2 -translate-x-1/2 mt-2.5 z-40 w-[min(660px,calc(100vw-64px))] rounded-card bg-bg text-text border border-border shadow-3 p-4 max-h-[min(74dvh,560px)] overflow-y-auto"
        >
          <SearchResultsBody
            query={query}
            selectedOccasionId={selectedOccasionId}
            onSelectOccasion={setSelectedOccasionId}
            onClearAll={() => {
              setQuery("");
              setSelectedOccasionId(null);
              inputRef.current?.focus();
            }}
            onClose={() => setSearchOpen(false)}
            products={products}
            occasions={occasions}
            searchUrl={buildSearchUrl()}
          />
        </div>
      ) : null}
    </div>
  );
}

/**
 * Anchored downward search dropdown for mobile (`<1024px`), attached directly
 * under the sticky forest-green header bar (zero centered modal popup).
 */
export function MobileHeaderSearchDropdown({
  products,
  occasions,
}: HeaderSearchProps) {
  const router = useRouter();
  const inputWrapperRef = useRef<HTMLFormElement>(null);

  const searchOpen = useCartStore((s) => s.searchOpen);
  const setSearchOpen = useCartStore((s) => s.setSearchOpen);

  const [query, setQuery] = useState("");
  const [selectedOccasionId, setSelectedOccasionId] = useState<string | null>(null);

  useEffect(() => {
    if (!searchOpen) return;
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    const frame = requestAnimationFrame(() => {
      const input = inputWrapperRef.current?.querySelector("input");
      input?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (window.matchMedia("(min-width: 1024px)").matches) return;
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen, setSearchOpen]);

  if (!searchOpen) {
    return null;
  }

  function buildSearchUrl(): string {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedOccasionId) params.set("occasion", selectedOccasionId);
    const qs = params.toString();
    return qs ? `/search?${qs}` : "/search";
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSearchOpen(false);
    router.push(buildSearchUrl());
  }

  return (
    <>
      <button
        type="button"
        aria-label="بستن جستجو"
        onClick={() => setSearchOpen(false)}
        className="fixed inset-0 top-16 bg-overlay z-30 cursor-default"
      />
      <div
        role="region"
        aria-label="جستجو در فروشگاه"
        className="popover-enter-anim absolute top-full inset-x-0 z-40 bg-bg text-text border-b border-border rounded-b-[28px] shadow-3 max-h-[min(60dvh,420px)] overflow-y-auto px-4 pt-3 pb-4"
      >
        <div className="space-y-3">
          <form onSubmit={handleSubmit} ref={inputWrapperRef} role="search">
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="نام دسته‌گل، گل، رنگ یا مناسبت..."
              aria-label="عبارت جستجو"
              startIcon={<Search strokeWidth={1.75} />}
              endIcon={
                query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="پاک کردن عبارت جستجو"
                    className="pointer-events-auto inline-flex items-center justify-center w-8 h-8 rounded-pill text-text-3 hover:text-text hover:bg-surface-2 cursor-pointer"
                  >
                    <X className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                ) : undefined
              }
            />
          </form>

          <SearchResultsBody
            query={query}
            selectedOccasionId={selectedOccasionId}
            onSelectOccasion={setSelectedOccasionId}
            onClearAll={() => {
              setQuery("");
              setSelectedOccasionId(null);
            }}
            onClose={() => setSearchOpen(false)}
            products={products}
            occasions={occasions}
            searchUrl={buildSearchUrl()}
            mobileBleedChips
            maxFeatured={2}
            maxFiltered={4}
          />
        </div>
      </div>
    </>
  );
}
