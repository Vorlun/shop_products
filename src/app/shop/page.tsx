import { getAllProducts } from "@/lib/products";
import { ProductGrid } from "@/components/product/product-grid";

export default function ShopPage() {
  const products = getAllProducts();

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">
          Barcha compoundlar
        </h1>
        <p className="mt-2 text-muted">
          Reconstitution-ready, batch-tested, COA-backed.
        </p>
      </div>

      <ProductGrid products={products} />
    </main>
  );
}
