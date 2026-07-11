import Link from "next/link";
import { ArrowRight, Star, ShieldCheck, FileCheck } from "lucide-react";
import { getAllProducts } from "@/lib/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

const steps = [
  {
    number: "1",
    title: "Synthesized to spec",
    description: "Structural consistency, batch to batch.",
  },
  {
    number: "2",
    title: "HPLC + Mass-Spec",
    description: "Identity and purity verified analytically.",
  },
  {
    number: "3",
    title: "Third-party COA",
    description: "Independently certified for every batch.",
  },
  {
    number: "4",
    title: "Discreet dispatch",
    description: "Lyophilized & lab-sealed, shipped standard.",
  },
];

export default function Home() {
  const products = getAllProducts();
  const featured = products[0];

  return (
    <main>
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Badge className="mb-6">Engineered for Controlled Research</Badge>

        <h1 className="max-w-2xl text-6xl font-black leading-[0.95] tracking-tight text-foreground">
          PURE
          <br />
          <span className="italic text-primary">PROVEN</span>
          <br />
          PRECISE
        </h1>

        <p className="mt-6 max-w-xl text-lg text-muted">
          Advanced peptide compounds for laboratory research and analytical
          evaluation — certified purity, backed by verifiable Certificates of
          Analysis.
        </p>

        <Link href="/shop">
          <Button size="lg" className="mt-8">
            Browse all compounds
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </section>

      {/* BEST SELLING */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground">
              Best-selling compounds
            </h2>
            <p className="mt-2 text-muted">
              Reconstitution-ready, batch-tested, COA-backed.
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline sm:flex"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {featured && (
          <div className="mt-10 grid gap-10 rounded-2xl border border-border bg-surface p-8 md:grid-cols-2">
            <div className="flex items-center justify-center rounded-xl bg-background p-10">
              <div className="text-center text-sm text-muted">
                [ {featured.name} rasmi shu yerga ]
              </div>
            </div>

            <div>
              <div className="flex flex-wrap gap-2">
                <Badge>HPLC Tested</Badge>
                <Badge>{featured.purity} Purity</Badge>
              </div>

              <h3 className="mt-4 text-3xl font-bold text-foreground">
                {featured.name}
              </h3>
              <p className="mt-1 text-muted">{featured.subtitle}</p>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">
                  {formatPrice(featured.price)}
                </span>
                <span className="text-muted">· {featured.dosage}</span>
              </div>

              <div className="mt-3 flex items-center gap-2 text-sm text-muted">
                <ShieldCheck className="h-4 w-4 text-primary" />
                {featured.purity} purity · HPLC + Mass-Spec verified
              </div>

              <div className="mt-2 flex gap-6 text-sm text-muted">
                <span>
                  CAS <span className="text-foreground">{featured.cas}</span>
                </span>
                <span>
                  Batch{" "}
                  <span className="text-foreground">{featured.batch}</span>
                </span>
              </div>

              <div className="mt-6 flex gap-3">
                <Link href={`/shop/${featured.slug}`}>
                  <Button>
                    Shop compound
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Button variant="outline">
                  <FileCheck className="h-4 w-4" />
                  View COA
                </Button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* MISSION */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight text-foreground">
          We don&apos;t manufacture outcomes.{" "}
          <span className="text-primary">We engineer variables.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-muted">
          PepMarket supplies research-grade peptides to labs, universities,
          and independent researchers across the U.S. We exist to make
          verifiable purity the default — every compound is synthesized to
          spec, independently third-party tested, and shipped with the
          documentation to prove it.
        </p>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-8 text-left md:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number}>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-primary text-sm font-bold text-primary">
                {step.number}
              </div>
              <h3 className="mt-4 font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{step.description}</p>
            </div>
          ))}
        </div>

        <Link href="/coa">
          <Button variant="outline" size="lg" className="mt-10">
            <FileCheck className="h-4 w-4" />
            Browse Certificates of Analysis
          </Button>
        </Link>
      </section>

      {/* PRODUCT GRID PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-3xl font-bold text-foreground">All compounds</h2>
        <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/shop/${product.slug}`}
              className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary"
            >
              <div className="flex h-32 items-center justify-center rounded-lg bg-background text-xs text-muted">
                [{product.name}]
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs text-muted">
                <Star className="h-3 w-3 fill-primary text-primary" />
                {product.rating} ({product.reviewCount})
              </div>
              <h3 className="mt-1 font-semibold text-foreground">
                {product.name}
              </h3>
              <p className="mt-1 text-sm font-bold text-foreground">
                {formatPrice(product.price)}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
