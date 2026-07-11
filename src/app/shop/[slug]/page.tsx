import { notFound } from "next/navigation";
import { ShieldCheck, FileCheck, Truck } from "lucide-react";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AddToCartPanel } from "@/components/product/add-to-cart-panel";
import { formatPrice } from "@/lib/utils";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid gap-12 md:grid-cols-2">
        {/* IMAGE */}
        <div className="flex h-96 items-center justify-center rounded-2xl border border-border bg-surface text-muted">
          [ {product.name} rasmi shu yerga ]
        </div>

        {/* INFO */}
        <div>
          <div className="flex flex-wrap gap-2">
            {product.badges.map((badge) => (
              <Badge key={badge}>{badge}</Badge>
            ))}
          </div>

          <h1 className="mt-4 text-3xl font-bold text-foreground">
            {product.name}
          </h1>
          <p className="mt-1 text-muted">{product.subtitle}</p>

          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">
              {formatPrice(product.price)}
            </span>
            <span className="text-muted">· {product.dosage}</span>
          </div>

          {!product.inStock && (
            <p className="mt-2 text-sm font-medium text-red-400">
              Hozircha mavjud emas
            </p>
          )}

          <p className="mt-4 text-sm leading-relaxed text-muted">
            {product.description}
          </p>

          <div className="mt-5 flex items-center gap-2 text-sm text-muted">
            <ShieldCheck className="h-4 w-4 text-primary" />
            {product.purity} purity · HPLC + Mass-Spec verified
          </div>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted">
            <Truck className="h-4 w-4 text-primary" />
            Discreet shipping · U.S. based
          </div>

          <div className="mt-4 flex gap-6 text-sm text-muted">
            <span>
              CAS <span className="text-foreground">{product.cas}</span>
            </span>
            <span>
              Batch <span className="text-foreground">{product.batch}</span>
            </span>
          </div>

          <AddToCartPanel product={product} />

          <Button variant="outline" className="mt-3 w-full">
            <FileCheck className="h-4 w-4" />
            View COA
          </Button>
        </div>
      </div>
    </main>
  );
}
