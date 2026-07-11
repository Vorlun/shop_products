"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { Heart, Minus, Plus, Star } from "lucide-react";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useUIStore } from "@/store/ui-store";
import { formatPrice, cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { status } = useSession();
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const cartQuantity = useCartStore((s) => s.items.find((i) => i.product.id === product.id)?.quantity ?? 0);

  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isInWishlist = useWishlistStore((s) => s.items.some((p) => p.id === product.id));
  const openAuthModal = useUIStore((s) => s.openAuthModal);
  const addToast = useUIStore((s) => s.addToast);

  const isAuthed = status === "authenticated";

  const stop = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleAdd = (e: React.MouseEvent) => {
    stop(e);
    if (!isAuthed) {
      openAuthModal("Savatga qo'shish uchun avval tizimga kiring");
      return;
    }
    addItem(product);
    addToast(`${product.name} savatga qo'shildi`);
  };

  const handleIncrease = (e: React.MouseEvent) => {
    stop(e);
    updateQuantity(product.id, cartQuantity + 1);
  };

  const handleDecrease = (e: React.MouseEvent) => {
    stop(e);
    if (cartQuantity <= 1) {
      removeItem(product.id);
    } else {
      updateQuantity(product.id, cartQuantity - 1);
    }
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    stop(e);
    if (!isAuthed) {
      openAuthModal("Saqlash uchun avval tizimga kiring");
      return;
    }
    toggleWishlist(product);
  };

  return (
    <Link href={`/shop/${product.slug}`} className="group relative flex flex-col rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary">
      <button onClick={handleToggleWishlist} className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 text-muted backdrop-blur hover:text-primary">
        <Heart className={cn("h-4 w-4", isInWishlist && "fill-primary text-primary")} />
      </button>

      <div className="absolute left-3 top-3 z-10 rounded-full bg-background/80 px-2 py-1 text-[10px] font-medium text-foreground backdrop-blur">
        {product.dosage}
      </div>

      <div className="flex h-36 items-center justify-center rounded-lg bg-background text-xs text-muted">
        [{product.name}]
      </div>

      {!product.inStock && (
        <div className="absolute inset-4 top-16 flex items-center justify-center rounded-lg bg-background/80 text-sm font-medium text-muted backdrop-blur">
          Out of stock
        </div>
      )}

      <div className="mt-3 flex items-center gap-1 text-xs text-muted">
        <Star className="h-3 w-3 fill-primary text-primary" />
        {product.rating} ({product.reviewCount})
      </div>

      <h3 className="mt-1 font-semibold text-foreground">{product.name}</h3>
      <p className="mt-0.5 truncate text-xs text-muted">{product.subtitle}</p>

      <div className="mt-3 flex items-center justify-between">
        <span className="font-bold text-foreground">{formatPrice(product.price)}</span>

        {cartQuantity > 0 ? (
          <div className="flex items-center overflow-hidden rounded-full bg-primary text-primary-foreground">
            <button onClick={handleDecrease} className="flex h-9 w-8 items-center justify-center hover:bg-blue-400">
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-5 text-center text-sm font-semibold">{cartQuantity}</span>
            <button onClick={handleIncrease} className="flex h-9 w-8 items-center justify-center hover:bg-blue-400">
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button onClick={handleAdd} disabled={!product.inStock} className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-40">
            <Plus className="h-4 w-4" />
          </button>
        )}
      </div>
    </Link>
  );
}
