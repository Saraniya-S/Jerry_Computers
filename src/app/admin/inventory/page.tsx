import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/account/PageHeader";
import { Inventory } from "@/components/admin/catalogue/Inventory";

export const metadata: Metadata = { title: "Inventory" };

export default function Page({ searchParams }: PageProps<"/admin/inventory">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Inventory searchParams={searchParams} area="/admin" />
    </Suspense>
  );
}
