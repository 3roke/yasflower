import type { ReactNode } from "react";
import { StoreShell } from "@/components/layout";
import { getRepositories } from "@/services";

export default async function StoreLayout({
  children,
}: {
  children: ReactNode;
}) {
  const repos = getRepositories();
  const [products, wrappingSets, occasions, storeProfile] = await Promise.all([
    repos.catalog.getProducts(),
    repos.wrapping.getWrappingSets(),
    repos.catalog.getOccasions(),
    repos.content.getStoreProfileSettings(),
  ]);

  return (
    <StoreShell
      products={products}
      wrappingSets={wrappingSets}
      occasions={occasions}
      storeProfile={storeProfile}
    >
      {children}
    </StoreShell>
  );
}
