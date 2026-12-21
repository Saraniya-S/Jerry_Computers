import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/account/PageHeader";
import { Brands } from "@/components/admin/catalogue/Brands";

export const metadata: Metadata = { title: "Brands" };

export default function Page({ searchParams }: PageProps<"/admin/brands">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Brands searchParams={searchParams} area="/admin" />
    </Suspense>
  );
}
