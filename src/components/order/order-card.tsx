"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Order } from "@/types/order";
import { getOrderStatus } from "@/lib/orders";
import { OrderStatusBadge } from "@/components/order/order-status-badge";
import { formatPrice } from "@/lib/utils";

interface OrderCardProps {
  order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
  const currentStatus = getOrderStatus(order);
  const previewItems = order.items.slice(0, 4);
  const extraCount = order.items.length - previewItems.length;
  const totalQuantity = order.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <Link
      href={`/order-confirmation/${order.id}`}
      className="group flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-center gap-5">
        <div className="flex -space-x-4">
          {previewItems.map((item) => (
            <div
              key={item.productId}
              className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-surface bg-background text-xs font-semibold text-muted"
              title={item.name}
            >
              {item.name.slice(0, 3).toUpperCase()}
            </div>
          ))}
          {extraCount > 0 && (
            <div className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-surface bg-background text-sm font-semibold text-muted">
              +{extraCount}
            </div>
          )}
        </div>

        <div>
          <p className="text-lg font-bold text-foreground">{order.id}</p>
          <p className="mt-1 text-sm text-muted">
            {new Date(order.createdAt).toLocaleDateString("uz-UZ", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
            {" · "}
            {totalQuantity} dona
          </p>
          <div className="mt-3">
            <OrderStatusBadge status={currentStatus} />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-6 border-t border-border pt-4 sm:justify-end sm:border-t-0 sm:pt-0">
        <p className="text-2xl font-bold text-foreground">{formatPrice(order.total)}</p>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-background text-muted transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ChevronRight className="h-5 w-5" />
        </div>
      </div>
    </Link>
  );
}
