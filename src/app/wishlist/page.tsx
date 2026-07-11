"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist-store";
import { useUIStore } from "@/store/ui-store";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const { status } = useSession();
  const items = useWishlistStore((s) => s.items);
  const openAuthModal = useUIStore((s) => s.openAuthModal);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && status === "unauthenticated") {
      openAuthModal("Sevimlilarni ko'rish uchun tizimga kiring");
    }
  }, [mounted, status, openAuthModal]);

  if (!mounted || status === "loading") {
    return (
      <main className="mx-auto max-w-7xl px-6 py-20 text-center text-muted">
        Yuklanmoqda...
      </main>
    );
  }

  if (status === "unauthenticated") {
    return (
      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
        <Heart className="h-10 w-10 text-muted" />
        <h1 className="mt-4 text-2xl font-bold text-foreground">
          Sevimlilarni ko&apos;rish uchun kiring
        </h1>
        <Button className="mt-6" onClick={() => openAuthModal()}>
          Kirish
        </Button>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
        <Heart className="h-10 w-10 text-muted" />
        <h1 className="mt-4 text-2xl font-bold text-foreground">
          Sevimlilar ro&apos;yxati bo&apos;sh
        </h1>
        <p className="mt-2 text-muted">
          Yoqtirgan compoundlaringizni yurakcha bosib saqlab qo&apos;ying.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-3xl font-bold text-foreground">Sevimlilar</h1>
      <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
