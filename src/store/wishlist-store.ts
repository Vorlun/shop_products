import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types/product';

interface WishlistState {
  items: Product[];
  toggleItem: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  removeItem: (productId: string) => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggleItem: (product) => {
        const exists = get().items.some((p) => p.id === product.id);
        set((state) => ({
          items: exists
            ? state.items.filter((p) => p.id !== product.id)
            : [...state.items, product],
        }));
      },
      isInWishlist: (productId) => get().items.some((p) => p.id === productId),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((p) => p.id !== productId),
        })),
    }),
    { name: 'pepmarket-wishlist' }
  )
);
