"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUIStore } from "@/store/ui-store";

export default function RegisterPage() {
  const router = useRouter();
  const openAuthModal = useUIStore((s) => s.openAuthModal);
  const setAuthModalMode = useUIStore((s) => s.setAuthModalMode);

  useEffect(() => {
    setAuthModalMode("register");
    openAuthModal();
    router.replace("/");
  }, [openAuthModal, setAuthModalMode, router]);

  return (
    <main className="mx-auto max-w-md px-6 py-24 text-center text-muted">
      Ro&apos;yxatdan o&apos;tish oynasi ochilmoqda...
    </main>
  );
}
