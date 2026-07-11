"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function FloatingCartBar() {
  const pathname = usePathname();
  const router = useRouter();
  const totalItems = useCartStore((s) => s.totalItems());
  const totalPrice = useCartStore((s) => s.totalPrice());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isShopArea = pathname === "/shop" || pathname.startsWith("/shop/");

  if (!mounted || !isShopArea || totalItems === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-30 flex items-center gap-4 rounded-2xl border border-border bg-surface p-3 pl-5 shadow-2xl">
      <div className="flex items-center gap-2 text-sm">
        <ShoppingBag className="h-4 w-4 text-primary" />
        <span className="text-muted">{totalItems} ta</span>
        <span className="font-bold text-foreground">{formatPrice(totalPrice)}</span>
      </div>
      <Button onClick={() => router.push("/checkout")}>
        Checkout
        <ArrowRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
