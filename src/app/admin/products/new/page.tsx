import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/account/PageHeader";
import { NewProduct } from "@/components/admin/catalogue/NewProduct";

export const metadata: Metadata = { title: "Add product" };

export default function Page() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <NewProduct area="/admin" />
    </Suspense>
  );
}
