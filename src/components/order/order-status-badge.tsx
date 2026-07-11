import { CheckCircle2, Clock, Truck, Package } from "lucide-react";
import { OrderStatusStep } from "@/lib/orders";
import { cn } from "@/lib/utils";

interface OrderStatusBadgeProps {
  status: OrderStatusStep;
}

const config: Record<OrderStatusStep, { label: string; icon: typeof Clock; className: string }> = {
  pending: {
    label: "Qabul qilindi",
    icon: Clock,
    className: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  },
  processing: {
    label: "Tayyorlanmoqda",
    icon: Package,
    className: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  shipped: {
    label: "Jo'natildi",
    icon: Truck,
    className: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  },
  delivered: {
    label: "Yetkazildi",
    icon: CheckCircle2,
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
};

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const { label, icon: Icon, className } = config[status];
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium", className)}>
      <Icon className="h-4 w-4" />
      {label}
    </span>
  );
}
