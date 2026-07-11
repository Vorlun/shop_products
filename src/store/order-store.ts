import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Order } from "@/types/order";

interface OrderState {
  orders: Order[];
  addOrder: (order: Order) => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
    }),
    { name: "pepmarket-orders" }
  )
);
