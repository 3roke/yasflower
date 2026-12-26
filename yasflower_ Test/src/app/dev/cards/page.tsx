import type { Metadata } from "next";
import { getRepositories } from "@/services";
import type {
  FlowerStemProduct,
  GreetingCardProduct,
  PlushToyProduct,
  ReadyBouquetProduct,
} from "@/types";
import { CardsShowcase } from "./CardsShowcase";

export const metadata: Metadata = {
  title: "Yasflower_ | بررسی کارت‌های محصول",
  robots: { index: false, follow: false },
};

export default async function DevCardsPage() {
  const repos = getRepositories("mock");
  const [products, occasions] = await Promise.all([
    repos.catalog.getProducts(),
    repos.catalog.getOccasions(),
  ]);

  const readyBouquets = products.filter(
    (p): p is ReadyBouquetProduct => p.type === "ready_bouquet",
  );
  const flowers = products.filter(
    (p): p is FlowerStemProduct => p.type === "flower_stem",
  );
  const plushToys = products.filter(
    (p): p is PlushToyProduct => p.type === "plush_toy",
  );
  const cards = products.filter(
    (p): p is GreetingCardProduct => p.type === "greeting_card",
  );

  return (
    <CardsShowcase
      readyBouquets={readyBouquets}
      flowers={flowers}
      plushToys={plushToys}
      cards={cards}
      occasions={occasions}
    />
  );
}
