"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Loader2, Lock } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useOrderStore } from "@/store/order-store";
import { useUIStore } from "@/store/ui-store";
import { Order } from "@/types/order";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const clearCart = useCartStore((s) => s.clearCart);
  const addOrder = useOrderStore((s) => s.addOrder);
  const openAuthModal = useUIStore((s) => s.openAuthModal);
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    country: "United States",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && status === "unauthenticated") {
      openAuthModal("Buyurtma berish uchun tizimga kiring");
    }
  }, [mounted, status, openAuthModal]);

  useEffect(() => {
    if (session?.user?.email) {
      setForm((f) => ({ ...f, email: session.user!.email ?? "" }));
    }
  }, [session]);

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (items.length === 0) {
      setError("Savat bo'sh");
      return;
    }

    setLoading(true);

    const order: Order = {
      id: `PM-${Date.now().toString(36).toUpperCase()}`,
      items: items.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
      })),
      shipping: form,
      total: totalPrice,
      createdAt: new Date().toISOString(),
    };

    setTimeout(() => {
      addOrder(order);
      clearCart();
      router.push(`/order-confirmation/${order.id}`);
    }, 600);
  };

  if (!mounted || status === "loading") {
    return <main className="mx-auto max-w-4xl px-6 py-20 text-center text-muted">Yuklanmoqda...</main>;
  }

  if (status === "unauthenticated") {
    return (
      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-foreground">Buyurtma berish uchun kiring</h1>
        <Button className="mt-6" onClick={() => openAuthModal()}>Kirish</Button>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-foreground">Savatingiz bo&apos;sh</h1>
        <Link href="/shop">
          <Button className="mt-6">Do&apos;konga o&apos;tish</Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold text-foreground">Checkout</h1>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h2 className="font-semibold text-foreground">Yetkazib berish ma&apos;lumotlari</h2>

          <Input placeholder="To'liq ism" value={form.fullName} onChange={(e) => updateField("fullName", e.target.value)} required />
          <Input type="email" placeholder="Email" value={form.email} onChange={(e) => updateField("email", e.target.value)} required />
          <Input placeholder="Manzil" value={form.address} onChange={(e) => updateField("address", e.target.value)} required />

          <div className="grid grid-cols-2 gap-3">
            <Input placeholder="Shahar" value={form.city} onChange={(e) => updateField("city", e.target.value)} required />
            <Input placeholder="Pochta indeksi" value={form.zip} onChange={(e) => updateField("zip", e.target.value)} required />
          </div>

          <Select value={form.country} onChange={(e) => updateField("country", e.target.value)}>
            <option>United States</option>
            <option>Uzbekistan</option>
            <option>United Kingdom</option>
            <option>Germany</option>
            <option>Canada</option>
          </Select>

          <h2 className="mt-4 font-semibold text-foreground">To&apos;lov</h2>
          <p className="rounded-lg border border-border bg-surface p-3 text-sm text-muted">
            Bu demo checkout — haqiqiy to&apos;lov tizimi hali ulanmagan. &quot;Buyurtmani tasdiqlash&quot; bosilganda soxta buyurtma yaratiladi va tarixga saqlanadi.
          </p>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <Button type="submit" size="lg" disabled={loading} className="mt-2 w-full">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
            Buyurtmani tasdiqlash
          </Button>
        </form>

        <div>
          <h2 className="font-semibold text-foreground">Buyurtma xulosasi</h2>
          <div className="mt-4 rounded-2xl border border-border bg-surface p-5">
            {items.map((item) => (
              <div key={item.product.id} className="flex justify-between border-b border-border py-3 text-sm last:border-0">
                <span className="text-foreground">{item.product.name} × {item.quantity}</span>
                <span className="text-muted">{formatPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
            <div className="mt-4 flex justify-between text-lg font-bold text-foreground">
              <span>Jami</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
