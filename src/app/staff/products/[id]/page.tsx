import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/account/PageHeader";
import { EditProduct } from "@/components/admin/catalogue/EditProduct";

export const metadata: Metadata = { title: "Edit product" };

export default function Page({ params, searchParams }: PageProps<"/staff/products/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <EditProduct params={params} searchParams={searchParams} area="/staff" />
    </Suspense>
  );
}
