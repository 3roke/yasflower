"use client";

import { useMemo, useState } from "react";
import { Info } from "lucide-react";
import {
  FlowerCard,
  ProductCard,
  ProductRail,
  SectionHeader,
  type StandardCardProduct,
} from "@/components/commerce";
import { useToast } from "@/components/ui";
import { businessConfig } from "@/config/business";
import {
  getActiveBouquetColorQuantities,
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

export interface FeaturedBouquetsSectionProps {
  title: string;
  bouquets: ReadyBouquetProduct[];
}

export interface FeaturedFlowersSectionProps {
  title: string;
  flowers: FlowerStemProduct[];
}

export interface CardsAndPlushSectionProps {
  title: string;
  plushToys: PlushToyProduct[];
  cards: GreetingCardProduct[];
  occasions: Occasion[];
}

function useStandardProductActions() {
  const hydrated = useHydrated();
  const cart = useCartStore((s) => s.cart);
  const wishlist = useCartStore((s) => s.wishlist);
  const addStandardItem = useCartStore((s) => s.addStandardItem);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const { toast } = useToast();

  const cartCounts = useMemo(
    () => (hydrated ? getStandardCartCounts(cart) : {}),
    [hydrated, cart],
  );
  const wishlistSet = useMemo(
    () => (hydrated ? new Set(wishlist) : new Set<string>()),
    [hydrated, wishlist],
  );

  function handleAddToCart(product: StandardCardProduct) {
    const result = addStandardItem(product, 1);
    if (!result.added) {
      toast({
        tone: result.capped ? "warning" : "danger",
        title: result.capped ? "حداکثر موجودی در سبد خرید" : "امکان افزودن به سبد نیست",
        description: result.capped
          ? `تمام موجودی قابل سفارش از «${product.name}» در سبد خرید شما قرار دارد.`
          : `«${product.name}» در حال حاضر موجود نیست.`,
      });
      return;
    }

    toast({
      tone: result.capped ? "warning" : "success",
      title: result.capped ? "حداکثر موجودی اضافه شد" : "به سبد خرید اضافه شد",
      description: result.capped
        ? `${toPersianDigits(result.quantity)} عدد از «${product.name}» (کل موجودی) در سبد خرید است.`
        : `«${product.name}» (${toPersianDigits(result.quantity)} عدد) در سبد خرید قرار گرفت.`,
    });
  }

  function handleToggleWishlist(productId: string, productName?: string) {
    const saved = toggleWishlist(productId);
    toast({
      tone: saved ? "success" : "info",
      title: saved ? "به علاقه‌مندی‌ها اضافه شد" : "از علاقه‌مندی‌ها حذف شد",
      description: productName,
    });
  }

  return {
    cartCounts,
    wishlistSet,
    handleAddToCart,
    handleToggleWishlist,
  };
}

export function FeaturedBouquetsSection({
  title,
  bouquets,
}: FeaturedBouquetsSectionProps) {
  const { cartCounts, wishlistSet, handleAddToCart, handleToggleWishlist } =
    useStandardProductActions();

  if (bouquets.length === 0) return null;

  return (
    <section className="bg-surface border-y border-border py-10 lg:py-20">
      <div className="container-store">
        <SectionHeader
          title={title}
          actionLabel="مشاهده همه"
          href="/bouquets"
        />

        <ProductRail ariaLabel={title}>
          {bouquets.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              layout="rail"
              href={`/product/${product.slug}`}
              inCartQuantity={cartCounts[product.id] ?? 0}
              wishlisted={wishlistSet.has(product.id)}
              onAddToCart={handleAddToCart}
              onToggleWishlist={(id) => handleToggleWishlist(id, product.name)}
            />
          ))}
        </ProductRail>
      </div>
    </section>
  );
}

export function FeaturedFlowersSection({
  title,
  flowers,
}: FeaturedFlowersSectionProps) {
  const hydrated = useHydrated();
  const cart = useCartStore((s) => s.cart);
  const activeCustomBouquetId = useCartStore((s) => s.activeCustomBouquetId);
  const wishlist = useCartStore((s) => s.wishlist);
  const addFlowerToActiveBouquet = useCartStore(
    (s) => s.addFlowerToActiveBouquet,
  );
  const updateCustomFlowerQty = useCartStore((s) => s.updateCustomFlowerQty);
  const removeCustomFlower = useCartStore((s) => s.removeCustomFlower);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const { toast } = useToast();

  const [selectedColors, setSelectedColors] = useState<Record<string, string>>(
    {},
  );

  const wishlistSet = useMemo(
    () => (hydrated ? new Set(wishlist) : new Set<string>()),
    [hydrated, wishlist],
  );

  function resolveActiveGroupId(): string | null {
    if (
      activeCustomBouquetId &&
      cart.customBouquets.some((g) => g.id === activeCustomBouquetId)
    ) {
      return activeCustomBouquetId;
    }
    return cart.customBouquets[0]?.id ?? null;
  }

  function handleSelectColor(flowerId: string, colorId: string) {
    setSelectedColors((prev) => ({ ...prev, [flowerId]: colorId }));
  }

  function handleAddStem(flower: FlowerStemProduct, color: FlowerColorVariant) {
    const result = addFlowerToActiveBouquet(flower, color);
    if (!result.added) {
      toast({
        tone: "danger",
        title: "امکان افزودن این رنگ نیست",
        description: `«${flower.name} (${color.name})» در حال حاضر ناموجود است.`,
      });
      return;
    }

    toast({
      tone: "success",
      title: "به دسته‌گل اختصاصی اضافه شد",
      description: `${toPersianDigits(result.quantity)} شاخه «${flower.name} (${color.name})» در دسته‌گل فعال شما ثبت شد.`,
    });
  }

  function handleChangeQuantity(
    flower: FlowerStemProduct,
    color: FlowerColorVariant,
    nextQty: number,
  ) {
    const groupId = resolveActiveGroupId();
    if (groupId) {
      updateCustomFlowerQty(groupId, flower.id, color.id, nextQty);
      return;
    }
    addFlowerToActiveBouquet(flower, color, nextQty);
  }

  function handleRemoveStem(
    flower: FlowerStemProduct,
    color: FlowerColorVariant,
  ) {
    const groupId = resolveActiveGroupId();
    if (!groupId) return;
    removeCustomFlower(groupId, flower.id, color.id);
    toast({
      tone: "info",
      title: "از دسته‌گل حذف شد",
      description: `«${flower.name} (${color.name})» از دسته‌گل اختصاصی برداشته شد.`,
    });
  }

  function handleToggleWishlist(flowerId: string, flowerName: string) {
    const saved = toggleWishlist(flowerId);
    toast({
      tone: saved ? "success" : "info",
      title: saved ? "به علاقه‌مندی‌ها اضافه شد" : "از علاقه‌مندی‌ها حذف شد",
      description: flowerName,
    });
  }

  if (flowers.length === 0) return null;

  return (
    <section className="bg-bg py-10 lg:py-20">
      <div className="container-store">
        <SectionHeader
          title={title}
          actionLabel="مشاهده همه"
          href="/flowers"
        />

        <ProductRail ariaLabel={title}>
          {flowers.map((flower) => (
            <FlowerCard
              key={flower.id}
              flower={flower}
              layout="rail"
              href={`/product/${flower.slug}`}
              selectedColorId={selectedColors[flower.id]}
              colorQuantities={
                hydrated
                  ? getActiveBouquetColorQuantities(
                      cart,
                      activeCustomBouquetId,
                      flower.id,
                    )
                  : undefined
              }
              wishlisted={wishlistSet.has(flower.id)}
              onSelectColor={handleSelectColor}
              onAddStem={handleAddStem}
              onChangeQuantity={handleChangeQuantity}
              onRemoveStem={handleRemoveStem}
              onToggleWishlist={(id) => handleToggleWishlist(id, flower.name)}
            />
          ))}
        </ProductRail>
      </div>
    </section>
  );
}

export function CardsAndPlushSection({
  title,
  plushToys,
  cards,
  occasions,
}: CardsAndPlushSectionProps) {
  const { cartCounts, wishlistSet, handleAddToCart, handleToggleWishlist } =
    useStandardProductActions();

  const occasionNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const occ of occasions) {
      map.set(occ.id, occ.name);
    }
    return map;
  }, [occasions]);

  const combined = useMemo<StandardCardProduct[]>(
    () => [...plushToys, ...cards],
    [plushToys, cards],
  );

  if (combined.length === 0) return null;

  return (
    <section className="bg-rose-50 border-y border-border py-10 lg:py-20">
      <div className="container-store">
        <SectionHeader
          title={title}
          actionLabel="مشاهده همه"
          href="/gifts"
          className="mb-3 lg:mb-4"
        />

        <p className="flex items-start gap-2 text-[13px] text-text-2 leading-relaxed mb-5 lg:mb-7 max-w-[70ch]">
          <Info
            className="w-4 h-4 text-rose-600 shrink-0 mt-1"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>
            {businessConfig.standaloneSales.allowPlushOnly
              ? "عروسک‌ها به‌صورت تکی هم قابل سفارش‌اند؛ کارت‌های تبریک با متن آماده همراه با دسته‌گل، گل شاخه‌ای یا عروسک ارسال می‌شوند."
              : businessConfig.standaloneSales.cardStandaloneBlockedMessageFa}
          </span>
        </p>

        <ProductRail ariaLabel={title}>
          {combined.map((product) => {
            const occasionName =
              product.type === "greeting_card"
                ? occasionNameById.get(product.primaryOccasionId) ??
                  occasionNameById.get(product.occasionIds[0] ?? "")
                : undefined;

            return (
              <ProductCard
                key={product.id}
                product={product}
                layout="rail"
                occasionName={occasionName}
                href={`/product/${product.slug}`}
                inCartQuantity={cartCounts[product.id] ?? 0}
                wishlisted={wishlistSet.has(product.id)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={(id) =>
                  handleToggleWishlist(id, product.name)
                }
              />
            );
          })}
        </ProductRail>
      </div>
    </section>
  );
}
