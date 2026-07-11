"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { User, Mail, Bell, Shield } from "lucide-react";
import { useUIStore } from "@/store/ui-store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AccountPage() {
  const { data: session, status } = useSession();
  const openAuthModal = useUIStore((s) => s.openAuthModal);
  const addToast = useUIStore((s) => s.addToast);
  const [mounted, setMounted] = useState(false);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && status === "unauthenticated") {
      openAuthModal("Sozlamalarni ko'rish uchun tizimga kiring");
    }
  }, [mounted, status, openAuthModal]);

  if (!mounted || status === "loading") {
    return <main className="mx-auto max-w-3xl px-6 py-20 text-center text-muted">Yuklanmoqda...</main>;
  }

  if (status === "unauthenticated") {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-foreground">Sozlamalarni ko&apos;rish uchun kiring</h1>
        <Button className="mt-6" onClick={() => openAuthModal()}>Kirish</Button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-bold text-foreground">Sozlamalar</h1>
      <p className="mt-2 text-muted">Akkount ma&apos;lumotlari va afzalliklaringizni boshqaring.</p>

      <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
        <div className="flex items-center gap-2 text-foreground">
          <User className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">Profil</h2>
        </div>

        <div className="mt-5 flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-sm text-muted">Ism</label>
            <Input defaultValue={session?.user?.name ?? ""} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm text-muted">Email</label>
            <Input defaultValue={session?.user?.email ?? ""} disabled />
          </div>
          <Button
            className="w-fit"
            onClick={() => addToast("Profil yangilandi")}
          >
            Saqlash
          </Button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
        <div className="flex items-center gap-2 text-foreground">
          <Bell className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">Bildirishnomalar</h2>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Email orqali xabar berish</p>
            <p className="text-sm text-muted">Buyurtma holati o&apos;zgarganda xabar oling</p>
          </div>
          <button
            onClick={() => setNotifications((v) => !v)}
            className={`relative h-6 w-11 rounded-full transition-colors ${notifications ? "bg-primary" : "bg-border"}`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${notifications ? "translate-x-5" : "translate-x-0.5"}`}
            />
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-surface p-6">
        <div className="flex items-center gap-2 text-foreground">
          <Shield className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">Xavfsizlik</h2>
        </div>
        <p className="mt-3 text-sm text-muted">
          Bu demo akkount — parolni o&apos;zgartirish va boshqa xavfsizlik sozlamalari
          real backend ulanganda qo&apos;shiladi.
        </p>
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-2xl border border-border bg-surface p-6 text-sm text-muted">
        <Mail className="h-4 w-4" />
        Savollaringiz bo&apos;lsa: support@pepmarket.net
      </div>
    </main>
  );
}
