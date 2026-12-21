import { PageHeader } from "@/components/account/PageHeader";
import { CategoryManager } from "@/components/admin/CategoryManager";
import { listCategoryTree } from "@/lib/server/admin/catalogue";
import { requirePermission } from "@/lib/server/permissions";
import type { CatalogueArea, SearchParams } from "./area";

export async function Categories({ searchParams, area }: { searchParams: SearchParams; area: CatalogueArea }) {
  await requirePermission("catalogue.manage", `${area}/categories`);
  const { q } = await searchParams;
  const tree = await listCategoryTree();
  const total = tree.reduce((n, d) => n + d.children.length, 0);
  return (
    <>
      <PageHeader title="Categories" count={total} description="Store departments and the sub-categories inside them. Products sit in a department and, optionally, one sub-category." />
      <CategoryManager tree={tree} initialQuery={typeof q === "string" ? q : ""} area={area} />
    </>
  );
}
