"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Flower2 } from "lucide-react";
import {
  FlowerCard,
  ProductCard,
  ProductGrid,
  ProductRail,
  SectionHeader,
  type StandardCardProduct,
} from "@/components/commerce";
import {
  Badge,
  Button,
  Chip,
  EmptyState,
  ProductCardSkeleton,
  Skeleton,
  useToast,
} from "@/components/ui";
import {
  getActiveBouquetColorQuantities,
  getCartBadgeCount,
  getStandardCartCounts,
  useCartStore,
} from "@/features/cart/store";
import { toPersianDigits } from "@/lib/digits";
import { useHydrated } from "@/lib/use-hydrated";
import type {
  FlowerColorVariant,
  FlowerStemProduct,
  GreetingCardProduct,
  Occasion,
  PlushToyProduct,
  ReadyBouquetProduct,
} from "@/types";

export interface CardsShowcaseProps {
  readyBouquets: ReadyBouquetProduct[];
  flowers: FlowerStemProduct[];
  plushToys: PlushToyProduct[];
  cards: GreetingCardProduct[];
  occasions: Occasion[];
}

export function CardsShowcase({
  readyBouquets,
  flowers,
  plushToys,
  cards,
  occasions,
}: CardsShowcaseProps) {
  const { toast } = useToast();
  const hydrated = useHydrated();
  const occasionMap = new Map(occasions.map((o) => [o.id, o.name]));

  const cart = useCartStore((s) => s.cart);
  const activeCustomBouquetId = useCartStore((s) => s.activeCustomBouquetId);
  const storeWishlist = useCartStore((s) => s.wishlist);
  const addStandardItem = useCartStore((s) => s.addStandardItem);
  const addFlowerToActiveBouquet = useCartStore((s) => s.addFlowerToActiveBouquet);
  const updateCustomFlowerQty = useCartStore((s) => s.updateCustomFlowerQty);
  const removeCustomFlower = useCartStore((s) => s.removeCustomFlower);
  const toggleWishlistInStore = useCartStore((s) => s.toggleWishlist);

  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [showSkeleton, setShowSkeleton] = useState(false);

  const cartCounts = hydrated ? getStandardCartCounts(cart) : {};
  const wishlist = hydrated ? storeWishlist : [];
  const totalBadgeCount = hydrated ? getCartBadgeCount(cart) : 0;

  const showcaseBouquets = readyBouquets.slice(0, 8);
  const filteredBouquets = showcaseBouquets.filter((product) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "discount") {
      return Boolean(product.compareAtPrice && product.compareAtPrice > product.price);
    }
    if (activeFilter === "in_stock") {
      return product.stock > 0 && product.availability !== "out_of_stock";
    }
    return product.occasionIds.includes(activeFilter);
  });

  const filterChips = [
    { id: "all", label: "همه حالت‌ها" },
    { id: "discount", label: "تخفیف‌دار" },
    { id: "in_stock", label: "فقط موجود" },
    ...occasions.map((o) => ({ id: o.id, label: o.name })),
  ];

  const railItems: StandardCardProduct[] = [
    ...plushToys.slice(0, 3),
    ...cards.slice(0, 4),
  ];

  const compactItems = [plushToys[0], cards[0], cards[2]].filter(
    (p): p is PlushToyProduct | GreetingCardProduct => Boolean(p),
  );

  function handleAddToCart(product: StandardCardProduct) {
    const result = addStandardItem(product, 1);
    if (!result.added) {
      toast({
        title: result.capped ? "حداکثر موجودی در سبد خرید است" : "این محصول ناموجود است",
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
      title: nowWishlisted ? "به علاقه‌مندی‌ها اضافه شد" : "از علاقه‌مندی‌ها حذف شد",
      tone: "info",
      durationMs: 2500,
    });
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

  function handleAddStem(flower: FlowerStemProduct, color: FlowerColorVariant) {
    const result = addFlowerToActiveBouquet(flower, color);
    if (!result.added) return;
    toast({
      title: "به دسته‌گل اضافه شد",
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

  function getFlowerColorQuantities(flowerId: string): Record<string, number> {
    if (!hydrated) return {};
    return getActiveBouquetColorQuantities(cart, activeCustomBouquetId, flowerId);
  }

  return (
    <div className="min-h-dvh bg-bg text-text">
      <header className="sticky top-0 z-30 bg-bg border-b border-border shadow-1">
        <div className="container-store h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-pill px-3 min-h-[44px] type-small text-text-2 hover:bg-rose-50 hover:text-rose-700 shrink-0"
            >
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">صفحه اصلی</span>
            </Link>
            <h1 className="type-h3 text-text truncate">بررسی کارت‌های محصول (فاز ۴)</h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {totalBadgeCount > 0 ? (
              <Badge variant="rose">
                سبد: {toPersianDigits(totalBadgeCount)}
              </Badge>
            ) : null}
            <Link href="/dev/components" className="hidden sm:inline-flex">
              <Button variant="ghost" size="sm">اجزای UI</Button>
            </Link>
            <Badge variant="leaf">آماده تأیید</Badge>
          </div>
        </div>
      </header>

      <main className="pb-20">
        {/* Intro bar + Full-bleed filterable Chip bar demo (.bleed-scroll-x) */}
        <section className="bg-surface border-b border-border py-8">
          <div className="container-store">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="type-h2 text-text">قلب فروشگاه: کارت‌های محصول و گل شاخه‌ای</h2>
                <p className="type-small text-text-2 max-w-[64ch]">
                  روی دسکتاپ روی کارت‌ها هاور کنید (یا با <bdi dir="ltr" className="font-latin">Tab</bdi> فوکوس بگیرید) تا دکمه علاقه‌مندی، سینی اطلاعات، تغییر عکس دوم، پیش‌نمایش رنگ و هاور کارت فشرده را ببینید. روی موبایل اسکرول افقی تمام‌عرض را تست کنید.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Chip
                  selected={showSkeleton}
                  onClick={() => setShowSkeleton((v) => !v)}
                >
                  {showSkeleton ? "نمایش کارت‌های واقعی" : "تست اسکلتون بارگذاری"}
                </Chip>
              </div>
            </div>

            {/* Section 5 — Edge-to-edge mobile filter chip bar (.bleed-scroll-x) */}
            <div className="mt-5 pt-5 border-t border-border">
              <div
                role="group"
                aria-label="فیلتر سریع دسته‌گل‌های آماده"
                className="bleed-scroll-x flex items-center gap-2 overflow-x-auto py-1 lg:flex-wrap lg:overflow-visible"
              >
                {filterChips.map((chip) => (
                  <Chip
                    key={chip.id}
                    selected={activeFilter === chip.id}
                    onClick={() => setActiveFilter(chip.id)}
                    className="shrink-0"
                  >
                    {chip.label}
                  </Chip>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 1. Ready Bouquets (Desktop 4-col grid / Mobile full-bleed horizontal rail) */}
        <section className="bg-bg py-10 lg:py-16">
          <div className="container-store">
            <SectionHeader
              title="دسته‌گل‌های آماده (همه حالت‌ها)"
              actionLabel={activeFilter !== "all" ? "نمایش همه" : undefined}
              onAction={activeFilter !== "all" ? () => setActiveFilter("all") : undefined}
            />
            <ProductGrid
              mobileMode="rail"
              ariaLabel="دسته‌گل‌های آماده"
              loading={showSkeleton}
              skeletonCount={4}
              isEmpty={filteredBouquets.length === 0}
              emptyState={
                <EmptyState
                  icon={<Flower2 strokeWidth={1.75} />}
                  title="دسته‌گل آماده‌ای با این فیلتر یافت نشد"
                  action={
                    <Button variant="secondary" onClick={() => setActiveFilter("all")}>
                      پاک کردن فیلتر
                    </Button>
                  }
                />
              }
            >
              {filteredBouquets.map((product) => (
                <ProductCard
                  key={product.id}
                  layout="rail"
                  product={product}
                  inCartQuantity={cartCounts[product.id] ?? 0}
                  wishlisted={wishlist.includes(product.id)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                />
              ))}
            </ProductGrid>
          </div>
        </section>

        {/* 2. Stem Flowers (FlowerCard via ProductGrid mobileMode="rail") */}
        <section className="bg-surface py-10 lg:py-16 border-y border-border">
          <div className="container-store">
            <SectionHeader title="گل‌های شاخه‌ای (FlowerCard)" />
            <ProductGrid
              mobileMode="rail"
              ariaLabel="گل‌های شاخه‌ای"
              loading={showSkeleton}
              skeletonCount={4}
            >
              {[
                flowers[0], // Dutch rose (8 colours + photo crossfade + unavailable burgundy + low-stock cream)
                flowers[1], // Tulip (discount + low-stock yellow)
                flowers[10], // Jasmine
                flowers[11], // Peony (seasonal unavailable)
              ]
                .filter((f): f is FlowerStemProduct => Boolean(f))
                .map((flower) => {
                  const defaultCol =
                    flower.colors.find((c) => c.stock > 0)?.id ??
                    flower.colors[0]?.id ??
                    "";
                  const activeCol = selectedColors[flower.id] ?? defaultCol;
                  const colorQuantities = getFlowerColorQuantities(flower.id);

                  return (
                    <FlowerCard
                      key={flower.id}
                      layout="rail"
                      flower={flower}
                      selectedColorId={activeCol}
                      colorQuantities={colorQuantities}
                      wishlisted={wishlist.includes(flower.id)}
                      onSelectColor={(fid, cid) =>
                        setSelectedColors((prev) => ({ ...prev, [fid]: cid }))
                      }
                      onAddStem={handleAddStem}
                      onChangeQuantity={handleChangeStemQty}
                      onRemoveStem={handleRemoveStem}
                      onToggleWishlist={handleToggleWishlist}
                    />
                  );
                })}
            </ProductGrid>
          </div>
        </section>

        {/* 3. Horizontal Rail (7 items: Desktop 5th-card peek + Mobile full-bleed scroll) */}
        <section className="bg-rose-50 py-10 lg:py-16">
          <div className="container-store">
            <SectionHeader title="عروسک و کارت تبریک (ریل افقی)" />
            <ProductRail ariaLabel="عروسک‌ها و کارت‌های تبریک">
              {showSkeleton
                ? Array.from({ length: 6 }).map((_, idx) => (
                    <ProductCardSkeleton key={idx} className="h-full" />
                  ))
                : railItems.map((product) => (
                    <ProductCard
                      key={product.id}
                      layout="rail"
                      product={product}
                      occasionName={
                        product.type === "greeting_card"
                          ? occasionMap.get(product.primaryOccasionId)
                          : undefined
                      }
                      inCartQuantity={cartCounts[product.id] ?? 0}
                      wishlisted={wishlist.includes(product.id)}
                      onAddToCart={handleAddToCart}
                      onToggleWishlist={handleToggleWishlist}
                    />
                  ))}
            </ProductRail>
          </div>
        </section>

        {/* 4. Compact horizontal variant (desktop hover lift + thumbnail zoom + button activation) */}
        <section className="bg-bg py-10 lg:py-16">
          <div className="container-store">
            <SectionHeader title="نسخه فشرده (پیشنهاد کنار سبد خرید)" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 lg:gap-4">
              {showSkeleton
                ? Array.from({ length: 3 }).map((_, idx) => (
                    <div
                      key={idx}
                      aria-hidden="true"
                      className="flex items-center gap-3 rounded-card border border-border bg-bg p-2.5"
                    >
                      <Skeleton variant="rect" className="w-16 aspect-[4/5] h-auto rounded-xs shrink-0" />
                      <div className="flex-1 space-y-2">
                        <Skeleton variant="text" className="w-4/5 h-4" />
                        <Skeleton variant="text" className="w-3/5 h-3" />
                        <Skeleton variant="text" className="w-24 h-4" />
                      </div>
                      <Skeleton variant="circle" className="w-11 h-11 shrink-0" />
                    </div>
                  ))
                : compactItems.map((product) => (
                    <ProductCard
                      key={product.id}
                      layout="compact"
                      product={product}
                      occasionName={
                        product.type === "greeting_card"
                          ? occasionMap.get(product.primaryOccasionId)
                          : undefined
                      }
                      inCartQuantity={cartCounts[product.id] ?? 0}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
