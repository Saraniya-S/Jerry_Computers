/**
 * Product management (products, inventory, categories, brands) is shared by the admin area and the
 * e-commerce staff portal. The area decides where links and redirects go; who may act is checked
 * on the server through the catalogue.manage and inventory.adjust permissions.
 */
export type CatalogueArea = "/admin" | "/staff";
export type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** Where a signed-in staff member manages the catalogue. */
export const catalogueArea = (role: string): CatalogueArea => (role === "admin" ? "/admin" : "/staff");
