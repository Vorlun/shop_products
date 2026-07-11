import { Order } from "@/types/order";

export type OrderStatusStep = "pending" | "processing" | "shipped" | "delivered";

export const statusSteps: { key: OrderStatusStep; label: string }[] = [
  { key: "pending", label: "Qabul qilindi" },
  { key: "processing", label: "Tayyorlanmoqda" },
  { key: "shipped", label: "Jo'natildi" },
  { key: "delivered", label: "Yetkazildi" },
];

export function getOrderStatus(order: Order): OrderStatusStep {
  const elapsedMinutes = (Date.now() - new Date(order.createdAt).getTime()) / 60000;
  if (elapsedMinutes < 1) return "pending";
  if (elapsedMinutes < 3) return "processing";
  if (elapsedMinutes < 6) return "shipped";
  return "delivered";
}

export function getStatusIndex(status: OrderStatusStep): number {
  return statusSteps.findIndex((s) => s.key === status);
}
