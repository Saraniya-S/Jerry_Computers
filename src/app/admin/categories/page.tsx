import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/account/PageHeader";
import { Categories } from "@/components/admin/catalogue/Categories";

export const metadata: Metadata = { title: "Categories" };

export default function Page({ searchParams }: PageProps<"/admin/categories">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Categories searchParams={searchParams} area="/admin" />
    </Suspense>
  );
}
