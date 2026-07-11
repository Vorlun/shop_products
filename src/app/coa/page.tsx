import { FileCheck, Download } from "lucide-react";
import { getAllProducts } from "@/lib/products";

export default function COAPage() {
  const products = getAllProducts();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold text-foreground">
        Certificates of Analysis
      </h1>
      <p className="mt-2 text-muted">
        Har bir partiya (batch) mustaqil laboratoriya tomonidan HPLC va
        Mass-Spec orqali tekshiriladi. Quyida barcha compoundlarning COA
        hujjatlarini topishingiz mumkin.
      </p>

      <div className="mt-8 divide-y divide-border rounded-2xl border border-border bg-surface">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex items-center justify-between px-6 py-4"
          >
            <div className="flex items-center gap-3">
              <FileCheck className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium text-foreground">{product.name}</p>
                <p className="text-sm text-muted">
                  Batch {product.batch} · {product.purity} purity
                </p>
              </div>
            </div>
            <button className="flex items-center gap-2 text-sm font-medium text-primary hover:underline">
              <Download className="h-4 w-4" />
              PDF
            </button>
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-muted">
        Eslatma: bu demo sahifa — real PDF fayllar keyingi bosqichda backend
        ulanganda qo&apos;shiladi.
      </p>
    </main>
  );
}
