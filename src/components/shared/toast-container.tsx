"use client";

import { CheckCircle2 } from "lucide-react";
import { useUIStore } from "@/store/ui-store";

export function ToastContainer() {
  const toasts = useUIStore((s) => s.toasts);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 flex-col gap-2">
      {toasts.map((toast) => (
        <div key={toast.id} className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          {toast.message}
        </div>
      ))}
    </div>
  );
}
