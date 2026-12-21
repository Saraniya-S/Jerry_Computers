import { PageHeader } from "@/components/account/PageHeader";
import { BrandManager } from "@/components/admin/BrandManager";
import { listBrands } from "@/lib/server/admin/catalogue";
import { requirePermission } from "@/lib/server/permissions";
import type { CatalogueArea, SearchParams } from "./area";

export async function Brands({ searchParams, area }: { searchParams: SearchParams; area: CatalogueArea }) {
  await requirePermission("catalogue.manage", `${area}/brands`);
  const { q: raw } = await searchParams;
  const q = typeof raw === "string" ? raw.trim().slice(0, 60) : "";
  const rows = await listBrands(q);
  return (
    <>
      <PageHeader title="Brands" count={rows.length} description="Manufacturers you sell. Choose a brand on each product; renaming one updates its products." />
      <BrandManager brands={rows.map((r) => ({ ...r.b, products: r.products }))} query={q} area={area} />
    </>
  );
}
