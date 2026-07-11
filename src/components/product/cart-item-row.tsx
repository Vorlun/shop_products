"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";

interface CartItemRowProps {
  product: Product;
  quantity: number;
}

export function CartItemRow({ product, quantity }: CartItemRowProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <div className="flex items-center gap-4 border-b border-border py-5">
      <Link
        href={`/shop/${product.slug}`}
        className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-surface text-[10px] text-muted"
      >
        [{product.name}]
      </Link>

      <div className="flex-1">
        <Link
          href={`/shop/${product.slug}`}
          className="font-semibold text-foreground hover:text-primary"
        >
          {product.name}
        </Link>
        <p className="text-sm text-muted">{product.dosage}</p>
        <p className="mt-1 font-medium text-foreground">
          {formatPrice(product.price)}
        </p>
      </div>

      <div className="flex items-center rounded-full border border-border">
        <button
          onClick={() => updateQuantity(product.id, Math.max(1, quantity - 1))}
          className="flex h-9 w-9 items-center justify-center text-muted hover:text-foreground"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <span className="w-6 text-center text-sm font-medium text-foreground">
          {quantity}
        </span>
        <button
          onClick={() => updateQuantity(product.id, quantity + 1)}
          className="flex h-9 w-9 items-center justify-center text-muted hover:text-foreground"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      <p className="w-20 text-right font-semibold text-foreground">
        {formatPrice(product.price * quantity)}
      </p>

      <button
        onClick={() => removeItem(product.id)}
        className="text-muted hover:text-red-400"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
