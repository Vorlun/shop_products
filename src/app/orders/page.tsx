"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { PackageSearch } from "lucide-react";
import { useOrderStore } from "@/store/order-store";
import { getOrderStatus, statusSteps, OrderStatusStep } from "@/lib/orders";
import { useUIStore } from "@/store/ui-store";
import { OrderCard } from "@/components/order/order-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function OrdersPage() {
  const { data: session, status } = useSession();
  const orders = useOrderStore((s) => s.orders);
  const openAuthModal = useUIStore((s) => s.openAuthModal);
  const [mounted, setMounted] = useState(false);
  const [filter, setFilter] = useState<OrderStatusStep | "all">("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && status === "unauthenticated") {
      openAuthModal("Buyurtmalar tarixini ko'rish uchun tizimga kiring");
    }
  }, [mounted, status, openAuthModal]);

  const myOrders = useMemo(
    () => orders.filter((o) => o.shipping.email === session?.user?.email),
    [orders, session]
  );

  const filteredOrders = useMemo(() => {
    if (filter === "all") return myOrders;
    return myOrders.filter((o) => getOrderStatus(o) === filter);
  }, [myOrders, filter]);

  if (!mounted || status === "loading") {
    return <main className="mx-auto max-w-5xl px-6 py-20 text-center text-muted">Yuklanmoqda...</main>;
  }

  if (status === "unauthenticated") {
    return (
      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
        <PackageSearch className="h-10 w-10 text-muted" />
        <h1 className="mt-4 text-2xl font-bold text-foreground">Buyurtmalar tarixini ko&apos;rish uchun kiring</h1>
        <Button className="mt-6" onClick={() => openAuthModal()}>Kirish</Button>
      </main>
    );
  }

  if (myOrders.length === 0) {
    return (
      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
        <PackageSearch className="h-10 w-10 text-muted" />
        <h1 className="mt-4 text-2xl font-bold text-foreground">Hali buyurtmalar yo&apos;q</h1>
        <p className="mt-2 text-muted">Birinchi buyurtmangizni bering, shu yerda ko&apos;rinadi.</p>
        <Link href="/shop">
          <Button className="mt-6">Do&apos;konga o&apos;tish</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-4xl font-bold text-foreground">Buyurtmalar tarixi</h1>
      <p className="mt-2 text-muted">Jami {myOrders.length} ta buyurtma</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "rounded-full border px-5 py-2 text-sm font-medium transition-colors",
            filter === "all"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          Barchasi
        </button>
        {statusSteps.map((step) => (
          <button
            key={step.key}
            onClick={() => setFilter(step.key)}
            className={cn(
              "rounded-full border px-5 py-2 text-sm font-medium transition-colors",
              filter === step.key
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {step.label}
          </button>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-5">
        {filteredOrders.length === 0 ? (
          <p className="py-12 text-center text-muted">Bu holatda buyurtma topilmadi.</p>
        ) : (
          filteredOrders.map((order) => <OrderCard key={order.id} order={order} />)
        )}
      </div>
    </main>
  );
}
