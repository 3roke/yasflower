import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CatalogListingSkeleton,
  CatalogListingView,
} from "@/components/commerce";
import { getRepositories } from "@/services";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const occasions = await getRepositories().catalog.getOccasions();
  const occasion = occasions.find((o) => o.slug === slug);
  if (!occasion) {
    return { title: "مناسبت پیدا نشد | Yasflower_" };
  }
  return {
    title: `${occasion.name} | Yasflower_`,
    description: occasion.shortDescription,
  };
}

export default async function OccasionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const repos = getRepositories();
  const [occasions, products] = await Promise.all([
    repos.catalog.getOccasions(),
    repos.catalog.getProducts(),
  ]);

  const occasion = occasions.find((o) => o.slug === slug);
  if (!occasion) {
    notFound();
  }

  return (
    <Suspense fallback={<CatalogListingSkeleton />}>
      <CatalogListingView
        kind="occasion"
        lockedOccasion={occasion}
        title={occasion.name}
        description={occasion.shortDescription}
        breadcrumbs={[
          { label: "خانه", href: "/" },
          { label: "مناسبت‌ها", href: "/occasions" },
          { label: occasion.name, href: `/occasions/${occasion.slug}` },
        ]}
        products={products}
        occasions={occasions}
        pageSize={8}
      />
    </Suspense>
  );
}
