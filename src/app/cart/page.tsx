"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useUIStore } from "@/store/ui-store";
import { CartItemRow } from "@/components/product/cart-item-row";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { status } = useSession();
  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const openAuthModal = useUIStore((s) => s.openAuthModal);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && status === "unauthenticated") {
      openAuthModal("Savatni ko'rish uchun tizimga kiring");
    }
  }, [mounted, status, openAuthModal]);

  if (!mounted || status === "loading") {
    return (
      <main className="mx-auto max-w-4xl px-6 py-20 text-center text-muted">
        Yuklanmoqda...
      </main>
    );
  }

  if (status === "unauthenticated") {
    return (
      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
        <ShoppingBag className="h-10 w-10 text-muted" />
        <h1 className="mt-4 text-2xl font-bold text-foreground">
          Savatni ko&apos;rish uchun kiring
        </h1>
        <p className="mt-2 text-muted">
          Savatingizdagi mahsulotlarni ko&apos;rish uchun tizimga kirishingiz kerak.
        </p>
        <Button className="mt-6" onClick={() => openAuthModal()}>
          Kirish
        </Button>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
        <ShoppingBag className="h-10 w-10 text-muted" />
        <h1 className="mt-4 text-2xl font-bold text-foreground">
          Savatingiz bo&apos;sh
        </h1>
        <p className="mt-2 text-muted">
          Hali hech qanday compound qo&apos;shmadingiz.
        </p>
        <Link href="/shop">
          <Button className="mt-6">Do&apos;konga o&apos;tish</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-bold text-foreground">Savat</h1>

      <div className="mt-8">
        {items.map((item) => (
          <CartItemRow
            key={item.product.id}
            product={item.product}
            quantity={item.quantity}
          />
        ))}
      </div>

      <div className="mt-8 flex flex-col items-end gap-4 border-t border-border pt-6">
        <div className="flex w-full max-w-xs justify-between text-lg">
          <span className="text-muted">Jami</span>
          <span className="font-bold text-foreground">
            {formatPrice(totalPrice)}
          </span>
        </div>
        <Link href="/checkout" className="w-full max-w-xs">
          <Button size="lg" className="w-full">
            Checkout&apos;ga o&apos;tish
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </main>
  );
}
