"use client";

import { useSession } from "next-auth/react";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useUIStore } from "@/store/ui-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AddToCartPanelProps {
  product: Product;
}

export function AddToCartPanel({ product }: AddToCartPanelProps) {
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
  const inCart = cartQuantity > 0;

  const requireAuth = (message: string) => {
    if (!isAuthed) {
      openAuthModal(message);
      return false;
    }
    return true;
  };

  const handleAdd = () => {
    if (!requireAuth("Savatga qo'shish uchun avval tizimga kiring")) return;
    addItem(product, 1);
    addToast(`${product.name} savatga qo'shildi`);
  };

  const handleIncrease = () => updateQuantity(product.id, cartQuantity + 1);

  const handleDecrease = () => {
    if (cartQuantity <= 1) {
      removeItem(product.id);
    } else {
      updateQuantity(product.id, cartQuantity - 1);
    }
  };

  const handleToggleWishlist = () => {
    if (!requireAuth("Saqlash uchun avval tizimga kiring")) return;
    toggleWishlist(product);
  };

  return (
    <div className="mt-6 flex items-center gap-3">
      {inCart ? (
        <div className="flex flex-1 items-center justify-between rounded-full bg-primary px-2 py-1 text-primary-foreground">
          <button onClick={handleDecrease} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-blue-400">
            <Minus className="h-4 w-4" />
          </button>
          <span className="flex items-center gap-2 font-semibold">
            <ShoppingBag className="h-4 w-4" />
            Savatda: {cartQuantity}
          </span>
          <button onClick={handleIncrease} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-blue-400">
            <Plus className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <Button size="lg" onClick={handleAdd} disabled={!product.inStock} className="flex-1">
          <ShoppingBag className="h-4 w-4" />
          Savatga qo&apos;shish
        </Button>
      )}

      <button onClick={handleToggleWishlist} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border text-muted hover:text-primary">
        <Heart className={cn("h-5 w-5", isInWishlist && "fill-primary text-primary")} />
      </button>
    </div>
  );
}
