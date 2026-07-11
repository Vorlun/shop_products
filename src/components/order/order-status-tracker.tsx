import { Check } from "lucide-react";
import { statusSteps, getStatusIndex, OrderStatusStep } from "@/lib/orders";
import { cn } from "@/lib/utils";

interface OrderStatusTrackerProps {
  status: OrderStatusStep;
}

export function OrderStatusTracker({ status }: OrderStatusTrackerProps) {
  const currentIndex = getStatusIndex(status);

  return (
    <div className="flex items-center">
      {statusSteps.map((step, index) => {
        const isDone = index <= currentIndex;
        const isLast = index === statusSteps.length - 1;
        return (
          <div key={step.key} className="flex flex-1 items-center">
            <div className="flex flex-col items-center gap-2">
              <div className={cn("flex h-8 w-8 items-center justify-center rounded-full border-2", isDone ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted")}>
                {isDone ? <Check className="h-4 w-4" /> : <span className="text-xs">{index + 1}</span>}
              </div>
              <span className={cn("text-center text-xs", isDone ? "text-foreground" : "text-muted")}>{step.label}</span>
            </div>
            {!isLast && <div className={cn("mx-2 h-0.5 flex-1", index < currentIndex ? "bg-primary" : "bg-border")} />}
          </div>
        );
      })}
    </div>
  );
}
