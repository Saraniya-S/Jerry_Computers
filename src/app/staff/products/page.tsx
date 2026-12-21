import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/account/PageHeader";
import { ProductsList } from "@/components/admin/catalogue/ProductsList";

export const metadata: Metadata = { title: "Products" };

export default function Page({ searchParams }: PageProps<"/staff/products">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProductsList searchParams={searchParams} area="/staff" />
    </Suspense>
  );
}
