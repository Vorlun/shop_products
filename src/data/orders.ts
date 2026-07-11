import { Order } from "@/types/order";

const orders: Order[] = [];

export function createOrder(order: Order): Order {
  orders.push(order);
  return order;
}

export function getOrderById(id: string): Order | undefined {
  return orders.find((o) => o.id === id);
}
