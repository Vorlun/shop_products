"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useOrderStore } from "@/store/order-store";
import { getOrderStatus } from "@/lib/orders";
import { OrderStatusTracker } from "@/components/order/order-status-tracker";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export default function OrderConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const orders = useOrderStore((s) => s.orders);

  useEffect(() => {
    params.then((p) => setId(p.id));
    setMounted(true);
  }, [params]);

  if (!mounted || id === null) {
    return <main className="mx-auto max-w-3xl px-6 py-24 text-center text-muted">Yuklanmoqda...</main>;
  }

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-foreground">Buyurtma topilmadi</h1>
        <Link href="/shop">
          <Button className="mt-6">Do&apos;konga qaytish</Button>
        </Link>
      </main>
    );
  }

  const currentStatus = getOrderStatus(order);

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex flex-col items-center text-center">
        <CheckCircle2 className="h-14 w-14 text-primary" />
        <h1 className="mt-4 text-3xl font-bold text-foreground">Buyurtmangiz qabul qilindi!</h1>
        <p className="mt-2 text-muted">Buyurtma raqami: <span className="text-foreground">{order.id}</span></p>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
        <h2 className="font-semibold text-foreground">Buyurtma holati</h2>
        <div className="mt-6">
          <OrderStatusTracker status={currentStatus} />
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
        <h2 className="font-semibold text-foreground">Buyurtma tafsilotlari</h2>
        <div className="mt-4">
          {order.items.map((item) => (
            <div key={item.productId} className="flex justify-between border-b border-border py-3 text-sm last:border-0">
              <span className="text-foreground">{item.name} × {item.quantity}</span>
              <span className="text-muted">{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between text-lg font-bold text-foreground">
          <span>Jami</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
        <h2 className="font-semibold text-foreground">Yetkazib berish manzili</h2>
        <p className="mt-2 text-sm text-muted">{order.shipping.fullName}</p>
        <p className="text-sm text-muted">{order.shipping.address}</p>
        <p className="text-sm text-muted">{order.shipping.city}, {order.shipping.zip}</p>
        <p className="text-sm text-muted">{order.shipping.country}</p>
      </div>

      <div className="mt-8 flex gap-3">
        <Link href="/orders" className="flex-1">
          <Button variant="outline" size="lg" className="w-full">Buyurtmalar tarixi</Button>
        </Link>
        <Link href="/shop" className="flex-1">
          <Button size="lg" className="w-full">Xaridni davom ettirish</Button>
        </Link>
      </div>
    </main>
  );
}
