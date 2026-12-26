import Link from "next/link";
import {
  BuilderPromoSection,
  CardsAndPlushSection,
  DeliveryInfoSection,
  FaqSection,
  FeaturedBouquetsSection,
  FeaturedFlowersSection,
  HeroSection,
  OccasionsSection,
} from "@/components/home";
import { Button, EmptyState } from "@/components/ui";
import { getRepositories } from "@/services";
import type {
  FlowerStemProduct,
  GreetingCardProduct,
  PlushToyProduct,
  ReadyBouquetProduct,
} from "@/types";

function prioritizeFeatured<T extends { featured: boolean; sortOrder: number }>(
  items: T[],
  limit: number,
): T[] {
  const sorted = [...items].sort((a, b) => a.sortOrder - b.sortOrder);
  const featured = sorted.filter((item) => item.featured);
  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }
  const nonFeatured = sorted.filter((item) => !item.featured);
  return [...featured, ...nonFeatured].slice(0, limit);
}

export default async function StoreHomePage() {
  const repos = getRepositories();

  const [
    sections,
    banners,
    occasions,
    products,
    wrappingSets,
    shippingSettings,
    faqs,
    storeProfile,
  ] = await Promise.all([
    repos.content.getHomepageSections(),
    repos.content.getHomepageBanners(),
    repos.catalog.getOccasions(),
    repos.catalog.getProducts(),
    repos.wrapping.getWrappingSets(),
    repos.shipping.getShippingSettings(),
    repos.content.getFaqs(),
    repos.content.getStoreProfileSettings(),
  ]);

  const primaryBanner = banners[0] ?? null;

  if (!primaryBanner && products.length === 0) {
    return (
      <section className="bg-surface py-16 lg:py-24">
        <div className="container-store">
          <EmptyState
            title="فروشگاه در حال آماده‌سازی است"
            description="در حال حاضر محصولی برای نمایش ثبت نشده است. به‌زودی دسته‌گل‌ها و گل‌های تازه یاس‌فلاور در اینجا نمایش داده می‌شوند."
            action={
              <Link href="/contact">
                <Button variant="primary" size="md">
                  تماس با فروشگاه
                </Button>
              </Link>
            }
          />
        </div>
      </section>
    );
  }

  const readyBouquets = products.filter(
    (p): p is ReadyBouquetProduct => p.type === "ready_bouquet",
  );
  const flowerStems = products.filter(
    (p): p is FlowerStemProduct => p.type === "flower_stem",
  );
  const plushToys = products.filter(
    (p): p is PlushToyProduct => p.type === "plush_toy",
  );
  const greetingCards = products.filter(
    (p): p is GreetingCardProduct => p.type === "greeting_card",
  );

  const railBouquets = prioritizeFeatured(
    readyBouquets.filter((b) => b.images.some((i) => Boolean(i.url))),
    8,
  );
  const imagedFeaturedFlowers = prioritizeFeatured(
    flowerStems.filter((f) => f.images.some((i) => Boolean(i.url))),
    8,
  );
  const railFlowers =
    imagedFeaturedFlowers.length > 0
      ? imagedFeaturedFlowers
      : prioritizeFeatured(flowerStems, 8);
  const railPlush = prioritizeFeatured(plushToys, 4);
  const railCards = prioritizeFeatured(greetingCards, 4);
  const homeOccasions = occasions.slice(0, 6);

  const accentBouquetImageUrl =
    railBouquets.find((b) => b.images.some((i) => i.url))?.images.find((i) => i.isPrimary && i.url)?.url ??
    railBouquets.find((b) => b.images.some((i) => i.url))?.images.find((i) => i.url)?.url ??
    null;
  const accentStemImageUrl =
    railFlowers.find((f) => f.slug === "tulip-stem" && f.images.some((i) => i.url))?.images[0]?.url ??
    railFlowers.find((f) => f.images.some((i) => i.url))?.images.find((i) => i.isPrimary && i.url)?.url ??
    null;

  const enabledSections = [...sections]
    .filter((section) => section.enabled)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <>
      {enabledSections.map((section) => {
        switch (section.key) {
          case "hero":
            if (!primaryBanner) return null;
            return (
              <HeroSection
                key={section.id}
                banner={primaryBanner}
                storeProfile={storeProfile}
                accentBouquetImageUrl={accentBouquetImageUrl}
                accentStemImageUrl={accentStemImageUrl}
              />
            );
          case "occasions":
            if (homeOccasions.length === 0) return null;
            return (
              <OccasionsSection
                key={section.id}
                title={section.titleFa}
                occasions={homeOccasions}
              />
            );
          case "featured_ready_bouquets":
            return (
              <FeaturedBouquetsSection
                key={section.id}
                title={section.titleFa}
                bouquets={railBouquets}
              />
            );
          case "custom_builder_promo":
            return (
              <BuilderPromoSection
                key={section.id}
                title={section.titleFa}
                flowers={railFlowers}
                wrappingSets={wrappingSets}
              />
            );
          case "featured_flowers":
            return (
              <FeaturedFlowersSection
                key={section.id}
                title={section.titleFa}
                flowers={railFlowers}
              />
            );
          case "cards_and_plush":
            return (
              <CardsAndPlushSection
                key={section.id}
                title={section.titleFa}
                plushToys={railPlush}
                cards={railCards}
                occasions={occasions}
              />
            );
          case "delivery_info":
            return (
              <DeliveryInfoSection
                key={section.id}
                title={section.titleFa}
                shippingSettings={shippingSettings}
                storeProfile={storeProfile}
              />
            );
          case "faq":
            return (
              <FaqSection
                key={section.id}
                title={section.titleFa}
                faqs={faqs}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
