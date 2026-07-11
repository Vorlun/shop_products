"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUIStore } from "@/store/ui-store";

export default function LoginPage() {
  const router = useRouter();
  const openAuthModal = useUIStore((s) => s.openAuthModal);
  const setAuthModalMode = useUIStore((s) => s.setAuthModalMode);

  useEffect(() => {
    setAuthModalMode("login");
    openAuthModal();
    router.replace("/");
  }, [openAuthModal, setAuthModalMode, router]);

  return (
    <main className="mx-auto max-w-md px-6 py-24 text-center text-muted">
      Kirish oynasi ochilmoqda...
    </main>
  );
}
