import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/account/PageHeader";
import { emptyProduct, ProductForm } from "@/components/admin/ProductForm";
import { productFormOptions } from "@/lib/server/admin/product-options";
import { requirePermission } from "@/lib/server/permissions";
import type { CatalogueArea } from "./area";

export async function NewProduct({ area }: { area: CatalogueArea }) {
  await requirePermission("catalogue.manage", `${area}/products/new`);
  const options = await productFormOptions();
  return (
    <>
      <PageHeader
        title="Add product"
        description="It goes live in the store as soon as it's created, unless you switch “Show in the store” off."
        actions={
          <Link href={`${area}/products`} className="inline-flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg">
            <ArrowLeft className="size-4" aria-hidden /> All products
          </Link>
        }
      />
      <ProductForm id={null} initial={emptyProduct} options={options} area={area} />
    </>
  );
}
